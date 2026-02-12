import React, { useState } from 'react';
import { Actor, WeeklySchedule } from '../../types';
import { X, Clock, Palmtree, ChevronLeft, ChevronRight } from 'lucide-react';

interface AvailabilityModalProps {
    actor: Actor;
    onClose: () => void;
    onUpdateActor: (actor: Actor) => void;
}

const AvailabilityModal: React.FC<AvailabilityModalProps> = ({ actor, onClose, onUpdateActor }) => {
    const [availTab, setAvailTab] = useState<'weekly' | 'holidays'>('weekly');
    const [calendarDate, setCalendarDate] = useState(new Date());

    const handleUpdateSchedule = (day: keyof WeeklySchedule, value: string) => {
        if (actor.weeklyAvailability) {
            const updatedSchedule = { ...actor.weeklyAvailability, [day]: value };
            const updatedActor = { ...actor, weeklyAvailability: updatedSchedule };
            onUpdateActor(updatedActor);
        }
    };

    const handleToggleDayStatus = (day: keyof WeeklySchedule) => {
        if (!actor.weeklyAvailability) return;
        const currentVal = actor.weeklyAvailability[day];
        const isCurrentlyUnavailable = currentVal.toLowerCase().includes('unavailable');
        const newVal = isCurrentlyUnavailable ? '09:00 - 18:00' : 'Unavailable';
        handleUpdateSchedule(day, newVal);
    };

    const handleToggleDateAvailability = (day: number) => {
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        const currentUnavailable = actor.unavailableDates || [];
        let newUnavailable;
        if (currentUnavailable.includes(dateStr)) {
            newUnavailable = currentUnavailable.filter(d => d !== dateStr);
        } else {
            newUnavailable = [...currentUnavailable, dateStr];
        }

        onUpdateActor({ ...actor, unavailableDates: newUnavailable });
    };

    const renderCalendar = () => {
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-10"></div>);
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isUnavailable = actor.unavailableDates?.includes(dateStr);
            days.push(
                <button key={day} onClick={() => handleToggleDateAvailability(day)}
                    className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${isUnavailable ? 'bg-rose-500 text-white font-bold hover:bg-rose-600 shadow-md transform hover:scale-105' : 'hover:bg-indigo-50 text-gray-700'}`}>
                    {day}
                </button>
            );
        }

        return (
            <div className="select-none bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <button onClick={() => setCalendarDate(new Date(year, month - 1, 1))} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft size={20} /></button>
                    <div className="font-bold text-gray-800 text-lg">{monthNames[month]} {year}</div>
                    <button onClick={() => setCalendarDate(new Date(year, month + 1, 1))} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight size={20} /></button>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center mb-4">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d} className="text-xs font-bold text-gray-400 uppercase tracking-wider">{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2 place-items-center">{days}</div>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Manage Availability</h3>
                            <p className="text-sm text-gray-500">{actor.fullName}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 bg-gray-50 p-2 rounded-full hover:bg-gray-100 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-1 flex bg-gray-100 rounded-xl m-6">
                    <button onClick={() => setAvailTab('weekly')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${availTab === 'weekly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Clock size={16} /> Weekly Schedule
                    </button>
                    <button onClick={() => setAvailTab('holidays')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${availTab === 'holidays' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        <Palmtree size={16} /> Specific Off-Dates
                    </button>
                </div>

                <div className="overflow-y-auto px-6 pb-6 h-full">
                    {availTab === 'weekly' ? (
                        <div className="space-y-3">
                            {actor.weeklyAvailability && Object.entries(actor.weeklyAvailability).map(([day, val]) => (
                                <div key={day} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group transition-all hover:bg-white hover:shadow-md">
                                    <div className="flex items-center gap-4">
                                        <button onClick={() => handleToggleDayStatus(day as keyof WeeklySchedule)} className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${(val as string).toLowerCase().includes('unavailable') ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-green-100 text-green-600 border border-green-200'}`}>
                                            <div className="w-2 h-2 rounded-full bg-current"></div>
                                        </button>
                                        <span className="capitalize font-bold text-gray-700">{day}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input type="text" value={val as string} onChange={(e) => handleUpdateSchedule(day as keyof WeeklySchedule, e.target.value)} disabled={(val as string).toLowerCase().includes('unavailable')} className={`text-right bg-transparent border-b border-dashed border-gray-300 px-1 py-0.5 text-sm font-medium focus:border-indigo-500 outline-none w-32 ${(val as string).toLowerCase().includes('unavailable') ? 'text-rose-400 border-none' : 'text-indigo-600'}`} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {renderCalendar()}
                        </div>
                    )}
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button onClick={onClose} className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Done</button>
                </div>
            </div>
        </div>
    );
};

export default AvailabilityModal;
