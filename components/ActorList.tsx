import React, { useState, useEffect } from 'react';
import { Actor, Gender, Ethnicity } from '../types';
import { Plus, X, Star, Calendar, Ruler, Phone, Camera, User } from 'lucide-react';
import ActorCard from './actors/ActorCard';
import ActorFilter from './actors/ActorFilter';
import ActorFormModal from './actors/ActorFormModal';
import AvailabilityModal from './actors/AvailabilityModal';

interface ActorListProps {
    actors: Actor[];
    onAddActor: (actor: Actor) => void;
    onUpdateActor: (actor: Actor) => void;
}

const ActorList: React.FC<ActorListProps> = ({ actors, onAddActor, onUpdateActor }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
    const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
    const [showAvailabilityModal, setShowAvailabilityModal] = useState<string | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const [filters, setFilters] = useState({
        gender: '',
        ethnicity: '',
        minAge: '',
        maxAge: '',
        nationality: '',
        minHeight: '',
        maxHeight: '',
        eyeColor: '',
        skinColor: '',
        clothingSize: '',
        pantsSize: '',
        shoeSize: '',
        minRating: '',
        notesKeyword: ''
    });

    const resetFilters = () => {
        setFilters({
            gender: '',
            ethnicity: '',
            minAge: '',
            maxAge: '',
            nationality: '',
            minHeight: '',
            maxHeight: '',
            eyeColor: '',
            skinColor: '',
            clothingSize: '',
            pantsSize: '',
            shoeSize: '',
            minRating: '',
            notesKeyword: ''
        });
        setSearchTerm('');
    };

    const filteredActors = actors.filter(actor => {
        const matchesSearch = searchTerm === '' ||
            actor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            actor.ethnicity.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesGender = filters.gender === '' || actor.gender === filters.gender;
        const matchesEthnicity = filters.ethnicity === '' || actor.ethnicity === filters.ethnicity;
        const matchesNationality = filters.nationality === '' || (actor.nationality && actor.nationality.toLowerCase().includes(filters.nationality.toLowerCase()));
        const matchesRating = filters.minRating === '' || actor.rating >= parseInt(filters.minRating);
        const matchesMinAge = filters.minAge === '' || actor.age >= parseInt(filters.minAge);
        const matchesMaxAge = filters.maxAge === '' || actor.age <= parseInt(filters.maxAge);
        const matchesMinHeight = filters.minHeight === '' || actor.heightCm >= parseInt(filters.minHeight);
        const matchesMaxHeight = filters.maxHeight === '' || actor.heightCm <= parseInt(filters.maxHeight);
        const matchesEyeColor = filters.eyeColor === '' || (actor.eyeColor && actor.eyeColor.toLowerCase().includes(filters.eyeColor.toLowerCase()));
        const matchesSkinColor = filters.skinColor === '' || (actor.skinColor && actor.skinColor.toLowerCase().includes(filters.skinColor.toLowerCase()));
        const matchesClothing = filters.clothingSize === '' || (actor.clothingSize && actor.clothingSize.toLowerCase() === filters.clothingSize.toLowerCase());
        const matchesPants = filters.pantsSize === '' || (actor.pantsSize && actor.pantsSize.toLowerCase().includes(filters.pantsSize.toLowerCase()));
        const matchesShoe = filters.shoeSize === '' || (actor.shoeSize && actor.shoeSize === filters.shoeSize);
        const matchesNotes = filters.notesKeyword === '' || (actor.notes && actor.notes.toLowerCase().includes(filters.notesKeyword.toLowerCase()));

        return matchesSearch && matchesGender && matchesEthnicity && matchesMinAge && matchesMaxAge &&
            matchesNationality && matchesRating && matchesMinHeight && matchesMaxHeight &&
            matchesEyeColor && matchesSkinColor && matchesClothing && matchesPants && matchesShoe && matchesNotes;
    });

    const activeFilterCount = Object.values(filters).filter(Boolean).length;

    const handleWhatsApp = (phone: string, name: string) => {
        const message = `Hello ${name}, this is CastingLink regarding your profile.`;
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const getActorImages = () => {
        if (!selectedActor) return [];
        return [selectedActor.photoUrl, ...(selectedActor.gallery || [])].filter(Boolean);
    };

    const currentImages = getActorImages();

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Talent Database</h2>
                    <div className="flex items-center gap-3 mt-2">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100/50">Node Synchronized</span>
                        <p className="text-slate-400 font-bold text-sm">Coordinate casting talent across Riyadh</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-3 bg-indigo-600 text-white px-8 py-4 rounded-2xl hover:bg-indigo-700 hover:scale-[1.02] transition-all shadow-xl shadow-indigo-200 font-black text-sm uppercase tracking-widest active:scale-95"
                >
                    <Plus size={20} />
                    <span>Add New Talent</span>
                </button>
            </div>

            <ActorFilter
                searchTerm={searchTerm} setSearchTerm={setSearchTerm}
                showFilters={showFilters} setShowFilters={setShowFilters}
                showAdvancedSearch={showAdvancedSearch} setShowAdvancedSearch={setShowAdvancedSearch}
                filters={filters} setFilters={setFilters}
                resetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
                filteredCount={filteredActors.length}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                {filteredActors.length === 0 && (
                    <div className="col-span-full py-20 text-center">
                        <h3 className="text-lg font-bold text-gray-900">No actors found</h3>
                        <p className="text-gray-500">Try adjusting your filters or search terms.</p>
                        <button onClick={resetFilters} className="mt-4 text-indigo-600 font-medium hover:underline">Clear all filters</button>
                    </div>
                )}
                {filteredActors.map(actor => (
                    <ActorCard
                        key={actor.id}
                        actor={actor}
                        onSelect={setSelectedActor}
                        onContact={handleWhatsApp}
                        onOpenSchedule={(act) => setShowAvailabilityModal(act.id)}
                    />
                ))}
            </div>

            {showAddModal && <ActorFormModal onAddActor={onAddActor} onClose={() => setShowAddModal(false)} />}

            {showAvailabilityModal && (
                <AvailabilityModal
                    actor={actors.find(a => a.id === showAvailabilityModal)!}
                    onClose={() => setShowAvailabilityModal(null)}
                    onUpdateActor={onUpdateActor}
                />
            )}

            {selectedActor && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[60] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
                        {/* Minimal Detail View Implementation - could be further extracted */}
                        <div className="relative w-full md:w-2/5 h-64 md:h-auto shrink-0 group">
                            <img src={selectedActor.photoUrl} alt={selectedActor.fullName} className="w-full h-full object-cover object-top" />
                            <button onClick={() => setSelectedActor(null)} className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-full md:hidden"><X size={20} /></button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-10 relative">
                            <button onClick={() => setSelectedActor(null)} className="absolute top-6 right-6 text-gray-400 bg-gray-50 p-2 rounded-full hidden md:block"><X size={24} /></button>
                            <h2 className="text-4xl font-extrabold text-gray-900">{selectedActor.fullName}</h2>
                            <div className="flex items-center gap-3 mt-2">
                                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold">{selectedActor.gender}</span>
                                <span className="px-3 py-1 bg-gray-50 text-gray-700 rounded-full text-xs font-bold">{selectedActor.ethnicity}</span>
                                <div className="flex items-center gap-1 text-amber-500 font-bold ml-2"><Star size={16} fill="currentColor" /> {selectedActor.rating}</div>
                            </div>
                            <div className="mt-8 space-y-4">
                                <p className="text-gray-600"><strong>Age:</strong> {selectedActor.age}</p>
                                <p className="text-gray-600"><strong>Height:</strong> {selectedActor.heightCm}cm</p>
                                <p className="text-gray-600"><strong>Nationality:</strong> {selectedActor.nationality || 'N/A'}</p>
                                <p className="text-gray-600"><strong>Notes:</strong> {selectedActor.notes || 'None'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ActorList;