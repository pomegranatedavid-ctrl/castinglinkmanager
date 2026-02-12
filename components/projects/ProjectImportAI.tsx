import React from 'react';
import { X, Loader2, AlertCircle, ClipboardPaste } from 'lucide-react';

interface DetectedField {
    key: string;
    value: string;
    decision: 'global' | 'project' | 'ignore';
}

interface ProjectImportAIProps {
    showImportModal: boolean;
    setShowImportModal: (val: boolean) => void;
    importText: string;
    setImportText: (val: string) => void;
    importMessage: string;
    isImporting: boolean;
    onProcessText: (text: string) => void;
    showFieldDecisionModal: boolean;
    detectedFields: DetectedField[];
    setDetectedFields: (val: DetectedField[]) => void;
    onDecisionSubmit: () => void;
    onImportFromClipboard: () => void;
}

const ProjectImportAI: React.FC<ProjectImportAIProps> = ({
    showImportModal, setShowImportModal,
    importText, setImportText,
    importMessage,
    isImporting,
    onProcessText,
    showFieldDecisionModal,
    detectedFields, setDetectedFields,
    onDecisionSubmit,
    onImportFromClipboard
}) => {
    return (
        <>
            {showImportModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-900">Smart Import</h3>
                            <button onClick={() => setShowImportModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <p className="text-sm text-gray-500 mb-4">
                                {importMessage || "Paste the project details below and our AI will extract the requirements."}
                            </p>
                            <textarea
                                className="w-full h-40 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-gray-900"
                                placeholder={`Title: My Project\nCompany: ABC Productions\nBudget: 2000 SAR...`}
                                value={importText}
                                onChange={(e) => setImportText(e.target.value)}
                            ></textarea>
                            <button
                                onClick={() => onProcessText(importText)}
                                disabled={isImporting}
                                className="w-full mt-4 bg-indigo-600 text-white py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {isImporting && <Loader2 size={16} className="animate-spin" />}
                                {isImporting ? 'Analyzing...' : 'Process Text'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showFieldDecisionModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-gray-100 flex items-center gap-3 bg-amber-50">
                            <AlertCircle className="text-amber-600" size={24} />
                            <div>
                                <h3 className="font-bold text-gray-900">New Fields Detected</h3>
                                <p className="text-xs text-amber-700">The AI found fields not in your standard form.</p>
                            </div>
                        </div>
                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                            {detectedFields.map((field, idx) => (
                                <div key={idx} className="p-4 border border-gray-200 rounded-xl bg-gray-50/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded text-sm">{field.key}</span>
                                        <span className="text-sm font-medium text-gray-600">{field.value}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 mt-3">
                                        <button
                                            onClick={() => {
                                                const updated = [...detectedFields];
                                                updated[idx].decision = 'global';
                                                setDetectedFields(updated);
                                            }}
                                            className={`text-xs py-2 rounded-lg font-medium transition-colors border ${field.decision === 'global' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'}`}
                                        >
                                            Add Permanently
                                        </button>
                                        <button
                                            onClick={() => {
                                                const updated = [...detectedFields];
                                                updated[idx].decision = 'project';
                                                setDetectedFields(updated);
                                            }}
                                            className={`text-xs py-2 rounded-lg font-medium transition-colors border ${field.decision === 'project' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'}`}
                                        >
                                            This Project Only
                                        </button>
                                        <button
                                            onClick={() => {
                                                const updated = [...detectedFields];
                                                updated[idx].decision = 'ignore';
                                                setDetectedFields(updated);
                                            }}
                                            className={`text-xs py-2 rounded-lg font-medium transition-colors border ${field.decision === 'ignore' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
                                        >
                                            Ignore
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button
                                onClick={onDecisionSubmit}
                                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                            >
                                Confirm Selection
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProjectImportAI;
