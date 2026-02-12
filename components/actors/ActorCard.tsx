import React from 'react';
import { Actor } from '../../types';
import { User, Star, Calendar, Ruler, Phone, Clock } from 'lucide-react';

interface ActorCardProps {
    actor: Actor;
    onSelect: (actor: Actor) => void;
    onContact: (phone: string, name: string) => void;
    onOpenSchedule: (actor: Actor) => void;
}

const ActorCard: React.FC<ActorCardProps> = ({ actor, onSelect, onContact, onOpenSchedule }) => {
    return (
        <div
            onClick={() => onSelect(actor)}
            className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-indigo-900/10 transition-all duration-500 overflow-hidden cursor-pointer h-full"
        >
            {/* Full Bleed Image */}
            <div className="aspect-[3/4] w-full relative overflow-hidden">
                {actor.photoUrl ? (
                    <img
                        src={actor.photoUrl}
                        alt={actor.fullName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                        <User size={64} className="text-slate-300" />
                    </div>
                )}

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/50 to-transparent opacity-90 transition-opacity duration-300" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/20 shadow-lg">
                        {actor.ethnicity}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/20 shadow-lg">
                        {actor.gender}
                    </span>
                </div>

                <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1 bg-amber-400 text-slate-900 px-2.5 py-1 rounded-lg font-bold text-xs shadow-lg">
                        <Star size={10} className="fill-slate-900" /> {actor.rating}
                    </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <h3 className="text-2xl font-bold text-white mb-1 leading-tight tracking-tight">{actor.fullName}</h3>

                    <div className="flex items-center gap-4 text-slate-300 text-sm font-medium mb-5">
                        <span className="flex items-center gap-1.5"><Calendar size={14} className="text-indigo-400" /> {actor.age} yrs</span>
                        <span className="w-1 h-1 rounded-full bg-slate-500"></span>
                        <span className="flex items-center gap-1.5"><Ruler size={14} className="text-indigo-400" /> {actor.heightCm}cm</span>
                    </div>

                    {/* Action Buttons - Reveal on Hover */}
                    <div className="grid grid-cols-2 gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 transform translate-y-4 group-hover:translate-y-0">
                        <button
                            onClick={(e) => { e.stopPropagation(); onContact(actor.phone, actor.fullName); }}
                            className="flex items-center justify-center gap-2 bg-white text-slate-900 py-3 rounded-xl hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-colors text-xs font-bold uppercase tracking-wide border border-transparent"
                        >
                            <Phone size={14} /> Contact
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onOpenSchedule(actor); }}
                            className="flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-500 transition-colors text-xs font-bold uppercase tracking-wide shadow-lg shadow-indigo-900/30"
                        >
                            <Clock size={14} /> Schedule
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActorCard;
