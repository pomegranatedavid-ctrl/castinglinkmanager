import React, { useState } from 'react';
import { Project, Gender, Ethnicity } from '../types';
import { Plus, X, ClipboardPaste, Archive, RotateCcw, FolderOpen, Loader2, Check, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import ProjectCard from './projects/ProjectCard';
import ProjectImportAI from './projects/ProjectImportAI';

interface ProjectListProps {
    projects: Project[];
    onSelectProject: (project: Project) => void;
    onAddProject: (project: Project) => void;
    onUpdateProject: (project: Project) => void;
    globalCustomFields: string[];
    onAddGlobalField: (field: string) => void;
}

interface DetectedField {
    key: string;
    value: string;
    decision: 'global' | 'project' | 'ignore';
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onSelectProject, onAddProject, onUpdateProject, globalCustomFields, onAddGlobalField }) => {
    const [showModal, setShowModal] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [viewArchived, setViewArchived] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);
    const [importText, setImportText] = useState('');
    const [importMessage, setImportMessage] = useState('');
    const [isImporting, setIsImporting] = useState(false);
    const [showFieldDecisionModal, setShowFieldDecisionModal] = useState(false);
    const [detectedFields, setDetectedFields] = useState<DetectedField[]>([]);
    const [pendingProjectData, setPendingProjectData] = useState<Partial<Project> | null>(null);

    const [newProject, setNewProject] = useState<Partial<Project>>({
        status: 'Draft',
        requirements: { gender: Gender.Male, minAge: 20, maxAge: 40, ethnicity: Ethnicity.Saudi, custom: {} }
    });

    const displayedProjects = projects.filter(p => viewArchived ? p.status === 'Completed' : p.status !== 'Completed');

    const handleArchive = (e: React.MouseEvent, project: Project) => {
        e.stopPropagation();
        if (confirm('Are you sure you want to archive this project?')) {
            onUpdateProject({ ...project, status: 'Completed' });
        }
    };

    const handleRestore = (e: React.MouseEvent, project: Project) => {
        e.stopPropagation();
        onUpdateProject({ ...project, status: 'Active' });
    };

    const handleCreate = (e: React.FormEvent) => {
        e.preventDefault();
        if (newProject.title && newProject.producerCompany) {
            onAddProject({
                id: `p${Date.now()}`,
                title: newProject.title,
                producerCompany: newProject.producerCompany,
                producerContactName: newProject.producerContactName || '',
                producerPhone: newProject.producerPhone || '',
                locationUrl: newProject.locationUrl || '',
                shootDate: newProject.shootDate || '',
                budgetPerActor: newProject.budgetPerActor || 0,
                currency: 'SAR',
                status: 'Active',
                requirements: newProject.requirements || {}
            });
            setShowModal(false);
            setCurrentStep(1);
            setNewProject({
                status: 'Draft',
                requirements: { gender: Gender.Male, minAge: 20, maxAge: 40, ethnicity: Ethnicity.Saudi, custom: {} }
            });
        }
    };

    const processImportedText = async (text: string) => {
        setIsImporting(true);
        try {
            const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });
            const response = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: `Analyze: "${text}" and extract title, producerCompany, producerContactName, producerPhone, locationUrl, shootDate, budgetPerActor, requirements (gender, ethnicity, minAge, maxAge, otherRequirements as list of {field, value}).`,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, producerCompany: { type: Type.STRING }, producerContactName: { type: Type.STRING }, producerPhone: { type: Type.STRING }, locationUrl: { type: Type.STRING }, shootDate: { type: Type.STRING }, budgetPerActor: { type: Type.NUMBER }, requirements: { type: Type.OBJECT, properties: { gender: { type: Type.STRING }, ethnicity: { type: Type.STRING }, minAge: { type: Type.NUMBER }, maxAge: { type: Type.NUMBER }, otherRequirements: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { field: { type: Type.STRING }, value: { type: Type.STRING } } } } } } } }
                }
            });
            const data = JSON.parse(response.text);
            const mergedProject: Partial<Project> = {
                ...newProject,
                title: data.title || newProject.title,
                producerCompany: data.producerCompany || newProject.producerCompany,
                producerContactName: data.producerContactName || newProject.producerContactName,
                producerPhone: data.producerPhone || newProject.producerPhone,
                locationUrl: data.locationUrl || newProject.locationUrl,
                shootDate: data.shootDate || newProject.shootDate,
                budgetPerActor: data.budgetPerActor || newProject.budgetPerActor,
                requirements: {
                    ...newProject.requirements,
                    gender: data.requirements?.gender || newProject.requirements?.gender,
                    ethnicity: data.requirements?.ethnicity || newProject.requirements?.ethnicity,
                    minAge: data.requirements?.minAge || newProject.requirements?.minAge,
                    maxAge: data.requirements?.maxAge || newProject.requirements?.maxAge,
                }
            };

            const extras = data.requirements?.otherRequirements || [];
            const newDetectedFields: DetectedField[] = [];
            extras.forEach((item: any) => {
                if (globalCustomFields.includes(item.field)) {
                    if (mergedProject.requirements?.custom) mergedProject.requirements.custom[item.field] = item.value;
                } else {
                    newDetectedFields.push({ key: item.field, value: item.value, decision: 'project' });
                }
            });

            if (newDetectedFields.length > 0) {
                setPendingProjectData(mergedProject);
                setDetectedFields(newDetectedFields);
                setShowFieldDecisionModal(true);
                setShowImportModal(false);
            } else {
                setNewProject(mergedProject);
                setShowModal(true);
                setCurrentStep(1);
                setShowImportModal(false);
            }
        } catch (error) {
            console.error("AI Import failed", error);
            setImportMessage("AI Processing Failed. Please fill manually.");
            setShowImportModal(true);
        } finally {
            setIsImporting(false);
        }
    };

    const handleDecisionSubmit = () => {
        if (!pendingProjectData) return;
        const finalCustom = { ...(pendingProjectData.requirements?.custom || {}) };
        detectedFields.forEach(field => {
            if (field.decision === 'ignore') return;
            if (field.decision === 'global') onAddGlobalField(field.key);
            finalCustom[field.key] = field.value;
        });
        setNewProject({ ...pendingProjectData, requirements: { ...pendingProjectData.requirements, custom: finalCustom } });
        setShowFieldDecisionModal(false);
        setShowModal(true);
        setCurrentStep(1);
        setPendingProjectData(null);
        setDetectedFields([]);
    };

    const handleImportFromClipboard = async () => {
        try {
            const text = await navigator.clipboard.readText();
            if (!text || text.trim() === '') {
                setImportMessage("Copy any Project details and click again.");
                setShowImportModal(true);
                return;
            }
            processImportedText(text);
        } catch (err) {
            setImportMessage("Clipboard access denied. Please paste below.");
            setShowImportModal(true);
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">{viewArchived ? 'Archived Logs' : 'Active Projects'}</h2>
                    <div className="flex items-center gap-3 mt-2">
                        <span className={`px-3 py-1 ${viewArchived ? 'bg-amber-50 text-amber-600 border-amber-100/50' : 'bg-rose-50 text-rose-600 border-rose-100/50'} rounded-full text-[10px] font-black uppercase tracking-widest border`}>
                            {viewArchived ? 'Historical Data' : 'Live Operations'}
                        </span>
                        <p className="text-slate-400 font-bold text-sm">{viewArchived ? 'Viewing production archives.' : 'Managing ongoing Riyadh productions.'}</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    {!viewArchived && (
                        <>
                            <button
                                onClick={handleImportFromClipboard}
                                disabled={isImporting}
                                className="flex items-center gap-3 glass-panel text-slate-700 border-white/50 px-6 py-4 rounded-2xl hover:bg-white/80 hover:scale-[1.02] transition-all shadow-premium font-black text-sm uppercase tracking-widest active:scale-95"
                            >
                                {isImporting ? <Loader2 size={18} className="animate-spin text-indigo-600" /> : <ClipboardPaste size={18} className="text-indigo-600" />}
                                <span className="hidden sm:inline">{isImporting ? 'Syncing...' : 'AI Sync'}</span>
                            </button>
                            <button
                                onClick={() => setShowModal(true)}
                                className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl hover:bg-indigo-700 hover:scale-[1.02] transition-all shadow-xl shadow-indigo-200 font-black text-sm uppercase tracking-widest active:scale-95"
                            >
                                <Plus size={18} /> Initiate New Project
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="flex p-1 bg-gray-100 rounded-xl w-fit">
                <button onClick={() => setViewArchived(false)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${!viewArchived ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Active</button>
                <button onClick={() => setViewArchived(true)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${viewArchived ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>Archived</button>
            </div>

            <div className="grid grid-cols-1 gap-5">
                {displayedProjects.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-300 text-center">
                        <div className="bg-gray-50 p-4 rounded-full mb-4"><FolderOpen size={32} className="text-gray-400" /></div>
                        <h3 className="text-lg font-bold text-gray-900">No {viewArchived ? 'archived' : 'active'} projects</h3>
                    </div>
                )}
                {displayedProjects.map(project => (
                    <ProjectCard key={project.id} project={project} onSelect={onSelectProject} onArchive={handleArchive} onRestore={handleRestore} isArchived={viewArchived} />
                ))}
            </div>

            <ProjectImportAI
                showImportModal={showImportModal} setShowImportModal={setShowImportModal}
                importText={importText} setImportText={setImportText}
                importMessage={importMessage} isImporting={isImporting}
                onProcessText={processImportedText}
                showFieldDecisionModal={showFieldDecisionModal}
                detectedFields={detectedFields} setDetectedFields={setDetectedFields}
                onDecisionSubmit={handleDecisionSubmit}
                onImportFromClipboard={handleImportFromClipboard}
            />

            {showModal && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center p-6 border-b border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900">Create New Project</h3>
                            <button onClick={() => setShowModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleCreate} className="p-8 overflow-y-auto space-y-5">
                            {currentStep === 1 && (
                                <>
                                    <input required placeholder="Project Title" className="w-full border p-3 rounded-lg" value={newProject.title || ''} onChange={e => setNewProject({ ...newProject, title: e.target.value })} />
                                    <input required placeholder="Company" className="w-full border p-3 rounded-lg" value={newProject.producerCompany || ''} onChange={e => setNewProject({ ...newProject, producerCompany: e.target.value })} />
                                </>
                            )}
                            <div className="flex justify-between pt-6">
                                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectList;
