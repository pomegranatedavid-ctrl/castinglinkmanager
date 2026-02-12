import React from 'react';
import { Project } from '../../types';
import { Film, Archive, Calendar, MapPin, DollarSign, ChevronRight, RotateCcw } from 'lucide-react';

interface ProjectCardProps {
    project: Project;
    onSelect: (project: Project) => void;
    onArchive: (e: React.MouseEvent, project: Project) => void;
    onRestore: (e: React.MouseEvent, project: Project) => void;
    isArchived: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, onArchive, onRestore, isArchived }) => {
    return (
        <div
            onClick={() => onSelect(project)}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden"
        >
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg ${isArchived ? 'bg-gray-100 text-gray-500' : 'bg-indigo-50 text-indigo-600'}`}>
                            {isArchived ? <Archive size={20} /> : <Film size={20} />}
                        </div>
                        <h3 className={`text-xl font-bold transition-colors ${isArchived ? 'text-gray-600' : 'text-gray-900 group-hover:text-indigo-700'}`}>
                            {project.title}
                        </h3>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide ${project.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                project.status === 'Completed' ? 'bg-gray-100 text-gray-600 border border-gray-200' :
                                    'bg-amber-50 text-amber-700 border border-amber-100'
                            }`}>
                            {project.status}
                        </span>
                    </div>

                    <p className="text-base text-gray-500 font-medium">{project.producerCompany} <span className="text-gray-300 mx-2">|</span> <span className="text-gray-400 font-normal">{project.producerContactName}</span></p>

                    <div className="flex flex-wrap items-center gap-6 mt-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-md border border-gray-100">
                            <Calendar size={16} className="text-indigo-500" />
                            <span className="font-medium">{project.shootDate}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-md border border-gray-100">
                            <MapPin size={16} className="text-indigo-500" />
                            <span className="truncate max-w-[200px] font-medium">Location Set</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:items-end gap-4 md:min-w-[200px] border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                    <div className="flex items-center gap-4 justify-between w-full">
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Budget</p>
                            <div className="flex items-center gap-1 text-indigo-900 font-bold text-lg">
                                <DollarSign size={16} className="text-indigo-500" />
                                {project.budgetPerActor.toLocaleString()} <span className="text-xs text-gray-400 font-normal">SAR</span>
                            </div>
                        </div>

                        {isArchived ? (
                            <button
                                onClick={(e) => onRestore(e, project)}
                                className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors z-10"
                                title="Restore Project"
                            >
                                <RotateCcw size={20} />
                            </button>
                        ) : (
                            <button
                                onClick={(e) => onArchive(e, project)}
                                className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors z-10"
                                title="Archive Project"
                            >
                                <Archive size={20} />
                            </button>
                        )}
                    </div>

                    <div className="self-end w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                        <ChevronRight className="text-gray-400 group-hover:text-white transition-colors" size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
