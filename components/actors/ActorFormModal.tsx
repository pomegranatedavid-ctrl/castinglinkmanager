import React, { useState, useRef } from 'react';
import { Actor, Gender, Ethnicity, WeeklySchedule } from '../../types';
import { X, Camera, Upload } from 'lucide-react';

const DEFAULT_SCHEDULE: WeeklySchedule = {
    monday: '09:00 - 18:00',
    tuesday: '09:00 - 18:00',
    wednesday: '09:00 - 18:00',
    thursday: '09:00 - 18:00',
    friday: 'Unavailable',
    saturday: '10:00 - 14:00',
    sunday: '09:00 - 18:00',
};

interface ActorFormModalProps {
    onAddActor: (actor: Actor) => void;
    onClose: () => void;
}

const ActorFormModal: React.FC<ActorFormModalProps> = ({ onAddActor, onClose }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [newActor, setNewActor] = useState<Partial<Actor>>({
        gender: Gender.Male,
        ethnicity: Ethnicity.Saudi,
        rating: 3,
        unavailableDates: [],
        weeklyAvailability: { ...DEFAULT_SCHEDULE },
        photoUrl: '',
        nationality: '',
        clothingSize: '',
        pantsSize: '',
        shoeSize: '',
        skinColor: '',
        eyeColor: '',
        gallery: []
    });

    const handleSaveActor = (e: React.FormEvent) => {
        e.preventDefault();
        if (newActor.fullName && newActor.phone) {
            onAddActor({
                id: `a${Date.now()}`,
                fullName: newActor.fullName,
                phone: newActor.phone,
                age: newActor.age || 25,
                gender: newActor.gender as Gender,
                ethnicity: newActor.ethnicity as Ethnicity,
                heightCm: newActor.heightCm || 170,
                photoUrl: newActor.photoUrl || `https://picsum.photos/400/600?random=${Date.now()}`,
                rating: newActor.rating || 3,
                notes: newActor.notes,
                unavailableDates: [],
                weeklyAvailability: newActor.weeklyAvailability || { ...DEFAULT_SCHEDULE },
                nationality: newActor.nationality,
                clothingSize: newActor.clothingSize,
                pantsSize: newActor.pantsSize,
                shoeSize: newActor.shoeSize,
                skinColor: newActor.skinColor,
                eyeColor: newActor.eyeColor,
                gallery: newActor.gallery
            });
            onClose();
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewActor(prev => ({ ...prev, photoUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewActor(prev => ({ ...prev, photoUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800">Add New Talent</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-gray-50 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSaveActor} className="overflow-y-auto p-8 space-y-8">
                    <div className="flex flex-col items-center justify-center mb-8">
                        <div
                            className={`relative w-40 h-40 rounded-full bg-gray-50 border-4 border-dashed flex items-center justify-center overflow-hidden transition-all group cursor-pointer
                  ${isDragging ? 'border-indigo-500 bg-indigo-50 scale-105 shadow-xl' : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-100'}
                  ${newActor.photoUrl ? 'border-solid border-indigo-200' : ''}
                  `}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {newActor.photoUrl ? (
                                <>
                                    <img src={newActor.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center flex-col text-white">
                                        <Camera size={24} className="mb-1" />
                                        <span className="text-xs font-bold">Change</span>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center p-4 pointer-events-none">
                                    <Upload size={32} className={`mx-auto mb-3 transition-colors ${isDragging ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-500'}`} />
                                    <span className={`block text-xs font-bold uppercase tracking-wide transition-colors ${isDragging ? 'text-indigo-700' : 'text-gray-500 group-hover:text-indigo-600'}`}>
                                        {isDragging ? 'Drop Image' : 'Upload Photo'}
                                    </span>
                                    <span className="text-[10px] text-gray-400 mt-1 block">or Drag & Drop</span>
                                </div>
                            )}
                            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                        </div>
                        {newActor.photoUrl && (
                            <button type="button" onClick={(e) => { e.stopPropagation(); setNewActor(prev => ({ ...prev, photoUrl: '' })); }} className="mt-3 text-xs text-rose-500 hover:text-rose-700 font-bold flex items-center gap-1">
                                <X size={12} /> Remove Photo
                            </button>
                        )}
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b pb-2">Personal Information</h4>
                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Full Name</label>
                                <input required className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    placeholder="Actor Name" value={newActor.fullName || ''} onChange={e => setNewActor({ ...newActor, fullName: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone (966...)</label>
                                <input required className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    placeholder="9665..." value={newActor.phone || ''} onChange={e => setNewActor({ ...newActor, phone: e.target.value })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Gender</label>
                                <select className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    value={newActor.gender} onChange={e => setNewActor({ ...newActor, gender: e.target.value as Gender })}>
                                    {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Ethnicity</label>
                                <select className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    value={newActor.ethnicity} onChange={e => setNewActor({ ...newActor, ethnicity: e.target.value as Ethnicity })}>
                                    {Object.values(Ethnicity).map(e => <option key={e} value={e}>{e}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Nationality</label>
                                <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    placeholder="e.g. Saudi" value={newActor.nationality || ''} onChange={e => setNewActor({ ...newActor, nationality: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Age</label>
                                <input type="number" className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    value={newActor.age || ''} onChange={e => setNewActor({ ...newActor, age: parseInt(e.target.value) })} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b pb-2">Physical Attributes & Sizes</h4>
                        <div className="grid grid-cols-3 gap-5">
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Height (cm)</label>
                                <input type="number" className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    value={newActor.heightCm || ''} onChange={e => setNewActor({ ...newActor, heightCm: parseInt(e.target.value) })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Skin Color</label>
                                <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    placeholder="e.g. Olive" value={newActor.skinColor || ''} onChange={e => setNewActor({ ...newActor, skinColor: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Eye Color</label>
                                <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900"
                                    placeholder="e.g. Brown" value={newActor.eyeColor || ''} onChange={e => setNewActor({ ...newActor, eyeColor: e.target.value })} />
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                        Save Actor Profile
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ActorFormModal;
