import React, { useState } from 'react';
import { Project, Actor, Booking, BookingStatus } from '../types';
import { ArrowLeft, MapPin, Phone, MessageCircle, Clock, CheckCircle, AlertTriangle, ExternalLink, Calendar, Search, Star, Plus, CalendarX, Share2, User, Ruler, Briefcase, DollarSign } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  allActors: Actor[];
  bookings: Booking[];
  onBack: () => void;
  onUpdateBooking: (booking: Booking) => void;
  onCreateBooking: (actorId: string) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, allActors, bookings, onBack, onUpdateBooking, onCreateBooking }) => {
  const [activeTab, setActiveTab] = useState<'booked' | 'find'>('booked');
  const projectBookings = bookings.filter(b => b.projectId === project.id);
  
  // Helper to get day of week
  const getDayOfWeek = (dateString: string) => {
    // Create date from YYYY-MM-DD safely
    const [y, m, d] = dateString.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  };

  // Matching Logic
  const matchedActors = allActors.filter(actor => {
    const r = project.requirements;
    const isGenderMatch = !r.gender || actor.gender === r.gender;
    const isEthMatch = !r.ethnicity || actor.ethnicity === r.ethnicity;
    const isAgeMatch = (!r.minAge || actor.age >= r.minAge) && (!r.maxAge || actor.age <= r.maxAge);
    
    // Don't show already booked actors in search
    const isBooked = projectBookings.some(b => b.actorId === actor.id);

    // Date Availability Check (Holidays)
    const isNotHoliday = !actor.unavailableDates?.includes(project.shootDate);
    
    // Weekly Schedule Check
    let isScheduleMatch = true;
    if (actor.weeklyAvailability) {
        const dayOfWeek = getDayOfWeek(project.shootDate);
        const schedule = (actor.weeklyAvailability as any)[dayOfWeek];
        if (schedule && (schedule.toLowerCase().includes('unavailable') || schedule.toLowerCase() === 'off')) {
            isScheduleMatch = false;
        }
    }

    return isGenderMatch && isEthMatch && isAgeMatch && !isBooked && isNotHoliday && isScheduleMatch;
  });

  const getActorDetails = (actorId: string) => allActors.find(a => a.id === actorId);

  const handleOvertimeTrigger = (booking: Booking) => {
    // Crucial: Set status to Overtime Pending to alert admin to negotiate
    onUpdateBooking({
      ...booking,
      status: BookingStatus.OvertimePending,
      workedHours: booking.standardHours + 1 // Default increment
    });
  };

  const handleWhatsAppNegotiation = (booking: Booking) => {
    const actor = getActorDetails(booking.actorId);
    if (!actor) return;
    
    const message = `Hi ${project.producerContactName}, regarding project "${project.title}". Actor ${actor.fullName} has exceeded the standard ${booking.standardHours} hours. We need to approve overtime budget.`;
    const url = `https://wa.me/${project.producerPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleSendCallSheet = (booking: Booking) => {
    const actor = getActorDetails(booking.actorId);
    if (!actor) return;

    const message = `
*CALL SHEET: ${project.title}*
📅 Date: ${project.shootDate}
📍 Location: ${project.locationUrl}
💰 Fee: ${project.budgetPerActor} ${project.currency}
Please confirm receipt.
    `.trim();
    
    const url = `https://wa.me/${actor.phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleShareProject = () => {
    const message = `*Project Details*\n\n🎬 Title: ${project.title}\n🏢 Client: ${project.producerCompany}\n📅 Date: ${project.shootDate}\n📍 Location: ${project.locationUrl}\n💰 Budget: ${project.budgetPerActor} ${project.currency}\n\nContact: ${project.producerContactName} (${project.producerPhone})`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <button onClick={onBack} className="flex items-center text-gray-500 hover:text-gray-900 transition-colors font-medium mb-4">
        <ArrowLeft size={20} className="mr-2" />
        Back to Projects
      </button>

      {/* Project Header - Cinematic Style */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-2xl mb-8 group">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
            <img 
            src="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=2000" 
            alt="Background" 
            className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-slate-900/60" />
        </div>

        <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row justify-between gap-8">
            <div className="flex-1 space-y-8">
                {/* Title & Company */}
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider backdrop-blur-sm">
                            {project.status} Project
                        </span>
                        <span className="text-slate-400 text-sm flex items-center gap-1.5 font-medium">
                            <Briefcase size={14} className="text-slate-500" /> {project.producerCompany}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                        {project.title}
                    </h1>
                </div>

                {/* Meta Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8 text-sm">
                    <div className="flex items-start gap-4 text-slate-300 group/item">
                        <div className="w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center border border-slate-700 group-hover/item:border-indigo-500/50 transition-colors">
                            <Calendar className="text-indigo-400" size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-0.5">Shoot Date</p>
                            <p className="font-semibold text-white text-base">{project.shootDate}</p>
                            <p className="text-xs text-slate-400 capitalize">{getDayOfWeek(project.shootDate)}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 text-slate-300 group/item">
                        <div className="w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center border border-slate-700 group-hover/item:border-emerald-500/50 transition-colors">
                            <MapPin className="text-emerald-400" size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-0.5">Location</p>
                            <a href={project.locationUrl} target="_blank" rel="noreferrer" className="font-semibold text-white hover:text-emerald-400 transition-colors flex items-center gap-1 group/link text-base">
                                View on Map <ExternalLink size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity -mt-0.5"/>
                            </a>
                             <p className="text-xs text-slate-400">Production Set</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4 text-slate-300 group/item">
                        <div className="w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center border border-slate-700 group-hover/item:border-amber-500/50 transition-colors">
                            <User className="text-amber-400" size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-0.5">Producer Contact</p>
                            <p className="font-semibold text-white text-base">{project.producerContactName}</p>
                            <p className="text-xs text-slate-400 font-mono">{project.producerPhone}</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="pt-2">
                    <button 
                        onClick={handleShareProject}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium border border-white/10 backdrop-blur-sm transition-all text-sm group"
                    >
                        <Share2 size={16} className="group-hover:scale-110 transition-transform" />
                        Share Brief
                    </button>
                </div>
            </div>

            {/* Budget Card */}
            <div className="md:w-72 shrink-0 flex flex-col">
                <div className="flex-1 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 p-6 flex flex-col justify-center items-center text-center relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <DollarSign size={120} />
                    </div>
                    <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-3">Budget / Actor</p>
                    <div className="flex items-baseline gap-1 text-4xl font-black text-white tracking-tight mb-6">
                        {project.budgetPerActor.toLocaleString()} <span className="text-lg font-medium text-slate-400">{project.currency}</span>
                    </div>
                    <div className="w-full h-px bg-white/10 mb-4"></div>
                    <div className="flex items-center gap-2 text-xs text-slate-300 bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
                        <Clock size={12} className="text-indigo-400" /> Standard Day: 6 Hours
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 sticky top-0 bg-gray-50/95 backdrop-blur z-10 pt-2">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('booked')}
            className={`py-4 px-2 border-b-2 font-bold text-sm transition-all ${
              activeTab === 'booked' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
            }`}
          >
             Booked Talent <span className="ml-2 bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-xs">{projectBookings.length}</span>
          </button>
          <button
            onClick={() => setActiveTab('find')}
             className={`py-4 px-2 border-b-2 font-bold text-sm transition-all ${
              activeTab === 'find' 
                ? 'border-indigo-600 text-indigo-600' 
                : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
            }`}
          >
            Find Matching Talent <span className="ml-2 bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-xs">{matchedActors.length}</span>
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'booked' ? (
        <div className="grid gap-4 animate-in slide-in-from-bottom-2 duration-300">
          {projectBookings.length === 0 && (
             <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-300 text-center">
                <div className="bg-gray-50 p-4 rounded-full mb-4">
                    <User size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No actors booked yet</h3>
                <p className="text-gray-500 max-w-sm mt-2">Switch to the "Find Matching Talent" tab to start casting for this project.</p>
                <button onClick={() => setActiveTab('find')} className="mt-4 text-indigo-600 font-medium hover:underline">Find Talent &rarr;</button>
             </div>
          )}
          {projectBookings.map(booking => {
            const actor = getActorDetails(booking.actorId);
            if (!actor) return null;
            
            const isOvertime = booking.status === BookingStatus.OvertimePending;
            const isCompleted = booking.status === BookingStatus.Completed;

            return (
              <div key={booking.id} className={`bg-white p-5 rounded-2xl shadow-sm border transition-all ${
                isOvertime 
                  ? 'border-rose-500 shadow-lg shadow-rose-100 ring-1 ring-rose-500/50 bg-rose-50/10' 
                  : 'border-gray-100 hover:shadow-md'
              }`}>
                <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
                  
                  {/* Actor Info */}
                  <div className="flex items-center gap-5 w-full lg:w-auto">
                    <div className="relative">
                        <img src={actor.photoUrl} alt="" className="w-16 h-16 rounded-full object-cover ring-2 ring-white shadow-md" />
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${
                          isCompleted ? 'bg-green-500' : isOvertime ? 'bg-rose-500' : 'bg-indigo-500'
                        }`}>
                            {isCompleted ? <CheckCircle size={10} className="text-white" /> : isOvertime ? <AlertTriangle size={10} className="text-white" /> : <Clock size={10} className="text-white" />}
                        </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{actor.fullName}</h3>
                      <p className="text-sm text-gray-500">{actor.phone}</p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2">
                     <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                       isOvertime ? 'bg-rose-100 text-rose-700 border border-rose-200 animate-pulse' : 
                       isCompleted ? 'bg-emerald-100 text-emerald-700' :
                       'bg-blue-50 text-blue-700 border border-blue-100'
                     }`}>
                       {isOvertime && <AlertTriangle size={12} className="shrink-0" />}
                       {booking.status}
                     </span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 justify-end w-full lg:w-auto">
                    <button 
                      onClick={() => handleSendCallSheet(booking)}
                      className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold border border-gray-200 shadow-sm"
                    >
                      <MessageCircle size={16} className="text-green-600" /> Send Call Sheet
                    </button>
                    
                    {!isOvertime && !isCompleted && (
                       <button 
                        onClick={() => handleOvertimeTrigger(booking)}
                        className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-semibold border border-gray-200 shadow-sm"
                      >
                        <Clock size={16} className="text-orange-500" /> + Overtime
                      </button>
                    )}

                    {isOvertime && (
                      <button 
                        onClick={() => handleWhatsAppNegotiation(booking)}
                        className="flex items-center gap-2 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors text-sm font-semibold shadow-md shadow-rose-200 animate-pulse"
                      >
                        <AlertTriangle size={16} /> Negotiate
                      </button>
                    )}

                    {!isCompleted && (
                        <button 
                        onClick={() => onUpdateBooking({...booking, status: BookingStatus.Completed})}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-semibold shadow-md shadow-indigo-200"
                        >
                            <CheckCircle size={16} /> Complete Job
                        </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300">
          <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl flex items-start gap-4">
             <div className="bg-white p-2 rounded-lg shadow-sm text-indigo-600">
                <Search size={24} />
             </div>
             <div>
               <p className="text-indigo-900 font-bold text-lg">Matching Requirements</p>
               <div className="flex flex-wrap gap-2 mt-2">
                   <span className="bg-white px-2 py-1 rounded text-xs font-semibold text-indigo-700 border border-indigo-100">{project.requirements.gender}</span>
                   <span className="bg-white px-2 py-1 rounded text-xs font-semibold text-indigo-700 border border-indigo-100">{project.requirements.ethnicity}</span>
                   <span className="bg-white px-2 py-1 rounded text-xs font-semibold text-indigo-700 border border-indigo-100">Age {project.requirements.minAge}-{project.requirements.maxAge}</span>
                   <span className="bg-white px-2 py-1 rounded text-xs font-semibold text-green-700 border border-green-100">Available: {project.shootDate}</span>
               </div>
             </div>
          </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {matchedActors.map(actor => (
                <div key={actor.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group flex flex-col h-full">
                    {/* Hero Image */}
                    <div className="relative aspect-[3/4] bg-gray-200">
                         <img src={actor.photoUrl} alt="" className="w-full h-full object-cover" />
                         <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
                            <span className="font-bold text-xs">{actor.rating}</span>
                            <Star size={10} className="fill-yellow-400 text-yellow-400" />
                         </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-bold text-lg text-gray-900 truncate">{actor.fullName}</h3>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1 mb-3">
                            <span className="flex items-center gap-1">{actor.age} yrs</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span className="flex items-center gap-1">{actor.heightCm}cm</span>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span>{actor.ethnicity}</span>
                        </div>
                        
                        {/* Schedule Check */}
                        {actor.weeklyAvailability && (
                            <div className="mb-4 text-xs bg-emerald-50 text-emerald-800 px-2 py-1.5 rounded border border-emerald-100 flex items-center gap-2">
                                <Clock size={12} />
                                <span className="font-medium truncate">{getDayOfWeek(project.shootDate)}: {(actor.weeklyAvailability as any)[getDayOfWeek(project.shootDate)]}</span>
                            </div>
                        )}

                        <button 
                            onClick={() => onCreateBooking(actor.id)}
                            className="mt-auto w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-bold shadow-lg shadow-indigo-200 flex justify-center items-center gap-2"
                        >
                            <Plus size={18} /> Book for Project
                        </button>
                    </div>
                </div>
             ))}
             {matchedActors.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                  <CalendarX size={48} className="text-gray-300 mb-4" />
                  <p className="text-lg font-medium text-gray-600">No matching actors found.</p>
                  <p className="text-sm text-gray-400 mt-1">Try adjusting the project requirements or checking unavailable dates.</p>
                </div>
             )}
           </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;