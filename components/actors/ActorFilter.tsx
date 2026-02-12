import React from 'react';
import { Search, Filter, SlidersHorizontal, RotateCcw, X, User, Eye, Ruler } from 'lucide-react';
import { Gender, Ethnicity } from '../../types';

interface ActorFilterProps {
    searchTerm: string;
    setSearchTerm: (val: string) => void;
    showFilters: boolean;
    setShowFilters: (val: boolean) => void;
    showAdvancedSearch: boolean;
    setShowAdvancedSearch: (val: boolean) => void;
    filters: any;
    setFilters: (val: any) => void;
    resetFilters: () => void;
    activeFilterCount: number;
    filteredCount: number;
}

const ActorFilter: React.FC<ActorFilterProps> = ({
    searchTerm, setSearchTerm,
    showFilters, setShowFilters,
    showAdvancedSearch, setShowAdvancedSearch,
    filters, setFilters,
    resetFilters,
    activeFilterCount,
    filteredCount
}) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 w-full md:max-w-xl transition-all">
                <Search className="text-gray-400 mr-3" size={20} />
                <input
                    type="text"
                    placeholder="Search by name, ethnicity, or keywords..."
                    className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400 text-base"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="h-5 w-px bg-gray-200 mx-3"></div>

                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 transition-colors mr-3 ${showFilters ? 'text-indigo-600 font-semibold' : 'text-gray-400 hover:text-indigo-600'}`}
                    title="Quick Filters"
                >
                    <Filter size={20} />
                </button>

                <button
                    onClick={() => setShowAdvancedSearch(true)}
                    className={`flex items-center gap-2 transition-colors ${showAdvancedSearch || activeFilterCount > 3 ? 'text-indigo-600 font-semibold' : 'text-gray-400 hover:text-indigo-600'}`}
                    title="Advanced Search"
                >
                    <SlidersHorizontal size={20} />
                    {activeFilterCount > 0 && <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full text-xs">{activeFilterCount}</span>}
                </button>
            </div>

            {/* Quick Filter Panel */}
            {showFilters && !showAdvancedSearch && (
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg animate-in slide-in-from-top-2">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Gender</label>
                            <select
                                className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gray-50/50"
                                value={filters.gender}
                                onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                            >
                                <option value="">All Genders</option>
                                {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Ethnicity</label>
                            <select
                                className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gray-50/50"
                                value={filters.ethnicity}
                                onChange={(e) => setFilters({ ...filters, ethnicity: e.target.value })}
                            >
                                <option value="">All Ethnicities</option>
                                {Object.values(Ethnicity).map(e => <option key={e} value={e}>{e}</option>)}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Age Range</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gray-50/50"
                                    value={filters.minAge}
                                    onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
                                />
                                <span className="text-gray-400">-</span>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gray-50/50"
                                    value={filters.maxAge}
                                    onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex items-end">
                            <button
                                onClick={resetFilters}
                                className="w-full py-2.5 text-sm font-semibold text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-gray-200 hover:border-rose-200 flex items-center justify-center gap-2"
                            >
                                <RotateCcw size={16} /> Reset Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Advanced Search Modal */}
            {showAdvancedSearch && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <SlidersHorizontal size={24} className="text-indigo-600" /> Advanced Search
                                </h3>
                                <p className="text-sm text-gray-500">Filter talent by precise attributes and characteristics.</p>
                            </div>
                            <button onClick={() => setShowAdvancedSearch(false)} className="text-gray-400 hover:text-gray-600 bg-white p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="overflow-y-auto p-8 space-y-8">
                            {/* Section 1: Demographics */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest border-b border-indigo-100 pb-2 flex items-center gap-2">
                                    <User size={14} /> Demographics
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Gender</label>
                                        <select className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            value={filters.gender} onChange={e => setFilters({ ...filters, gender: e.target.value })}>
                                            <option value="">Any</option>
                                            {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Ethnicity</label>
                                        <select className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            value={filters.ethnicity} onChange={e => setFilters({ ...filters, ethnicity: e.target.value })}>
                                            <option value="">Any</option>
                                            {Object.values(Ethnicity).map(e => <option key={e} value={e}>{e}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Nationality</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. Saudi"
                                            value={filters.nationality} onChange={e => setFilters({ ...filters, nationality: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Min Rating</label>
                                        <select className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            value={filters.minRating} onChange={e => setFilters({ ...filters, minRating: e.target.value })}>
                                            <option value="">Any Rating</option>
                                            <option value="1">1 Star & Up</option>
                                            <option value="2">2 Stars & Up</option>
                                            <option value="3">3 Stars & Up</option>
                                            <option value="4">4 Stars & Up</option>
                                            <option value="5">5 Stars Only</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Physical Attributes */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest border-b border-indigo-100 pb-2 flex items-center gap-2">
                                    <Eye size={14} /> Physical Attributes
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Age Range</label>
                                        <div className="flex items-center gap-2">
                                            <input type="number" placeholder="Min" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                value={filters.minAge} onChange={e => setFilters({ ...filters, minAge: e.target.value })} />
                                            <span className="text-gray-400">-</span>
                                            <input type="number" placeholder="Max" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                value={filters.maxAge} onChange={e => setFilters({ ...filters, maxAge: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Height Range (cm)</label>
                                        <div className="flex items-center gap-2">
                                            <input type="number" placeholder="Min" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                value={filters.minHeight} onChange={e => setFilters({ ...filters, minHeight: e.target.value })} />
                                            <span className="text-gray-400">-</span>
                                            <input type="number" placeholder="Max" className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                value={filters.maxHeight} onChange={e => setFilters({ ...filters, maxHeight: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Eye Color</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. Brown"
                                            value={filters.eyeColor} onChange={e => setFilters({ ...filters, eyeColor: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Skin Color</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. Olive"
                                            value={filters.skinColor} onChange={e => setFilters({ ...filters, skinColor: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Sizes */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest border-b border-indigo-100 pb-2 flex items-center gap-2">
                                    <Ruler size={14} /> Sizes
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Clothing Size</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. M"
                                            value={filters.clothingSize} onChange={e => setFilters({ ...filters, clothingSize: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Pants Size</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. 32"
                                            value={filters.pantsSize} onChange={e => setFilters({ ...filters, pantsSize: e.target.value })} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Shoe Size</label>
                                        <input className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="e.g. 42"
                                            value={filters.shoeSize} onChange={e => setFilters({ ...filters, shoeSize: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            {/* Section 4: Keywords */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-indigo-500 uppercase tracking-widest border-b border-indigo-100 pb-2 flex items-center gap-2">
                                    <Search size={14} /> Keywords & Notes
                                </h4>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Keywords in Notes</label>
                                    <input className="w-full border border-gray-200 rounded-lg p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                        placeholder="e.g. Beard, Driving License, Fluent English..."
                                        value={filters.notesKeyword} onChange={e => setFilters({ ...filters, notesKeyword: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between">
                            <button
                                onClick={resetFilters}
                                className="flex items-center gap-2 px-6 py-3 rounded-xl text-gray-600 font-bold hover:bg-gray-200 transition-colors"
                            >
                                <RotateCcw size={18} /> Clear Filters
                            </button>
                            <button
                                onClick={() => setShowAdvancedSearch(false)}
                                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                            >
                                View {filteredCount} Results
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ActorFilter;
