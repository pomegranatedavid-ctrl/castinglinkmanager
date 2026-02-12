import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ActorList from './components/ActorList';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import ProducerList from './components/ProducerList';
import { Actor, Project, Booking, BookingStatus, Producer } from './types';
import { useAppStore } from './hooks/useAppStore';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const {
    actors,
    projects,
    bookings,
    producers,
    globalCustomFields,
    handleAddActor,
    handleUpdateActor,
    handleAddProject,
    handleUpdateProject,
    handleAddProducer,
    handleUpdateProducer,
    handleCreateBooking,
    handleUpdateBooking,
    handleAddGlobalField
  } = useAppStore();

  // Navigation State
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Handlers
  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setActiveTab('projects');
  };

  const internalHandleCreateBooking = (actorId: string) => {
    if (!selectedProject) return;
    handleCreateBooking(actorId, selectedProject.id, selectedProject.budgetPerActor);
    setActiveTab('projects');
  };


  // View Logic
  const renderContent = () => {
    if (selectedProject) {
      return (
        <ProjectDetail
          project={selectedProject}
          allActors={actors}
          bookings={bookings}
          onBack={() => setSelectedProject(null)}
          onCreateBooking={internalHandleCreateBooking}
          onUpdateBooking={handleUpdateBooking}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard actors={actors} projects={projects} bookings={bookings} setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedProject(null);
        }} />;
      case 'actors':
        return <ActorList actors={actors} onAddActor={handleAddActor} onUpdateActor={handleUpdateActor} />;
      case 'projects':
        return <ProjectList
          projects={projects}
          onSelectProject={handleSelectProject}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          globalCustomFields={globalCustomFields}
          onAddGlobalField={handleAddGlobalField}
        />;
      case 'producers':
        return <ProducerList
          producers={producers}
          onAddProducer={handleAddProducer}
          onUpdateProducer={handleUpdateProducer}
        />;
      default:
        return <Dashboard actors={actors} projects={projects} bookings={bookings} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-transparent">
      {/* Premium Glass Header / Logic Node Grid */}
      <header className="h-20 glass-panel border-b border-white/20 z-50 px-8 flex items-center justify-between shadow-premium shrink-0 mx-6 mt-4 rounded-3xl">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
               <span className="text-xl font-bold">C</span>
             </div>
             <div>
               <h1 className="text-xl font-extrabold text-slate-800 tracking-tight leading-none">CastingLink</h1>
               <div className="flex items-center gap-2 mt-1">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                 <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Node Synchronized</p>
               </div>
             </div>
          </div>

          <nav className="hidden lg:flex items-center bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'projects', label: 'Projects' },
              { id: 'actors', label: 'Actors' },
              { id: 'producers', label: 'Companies' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSelectedProject(null);
                }}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                  (activeTab === item.id && !selectedProject) || (item.id === 'projects' && selectedProject)
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Riyadh Command</p>
            <p className="text-sm font-black text-slate-800">
              {new Date().toLocaleTimeString('en-SA', { hour: '2-digit', minute: '2-digit', hour12: false })} AST
            </p>
          </div>
          
          <button
            className="w-12 h-12 glass-panel flex items-center justify-center rounded-2xl hover:scale-110 transition-transform border-slate-200 shadow-sm overflow-hidden"
            title="User Profile"
          >
            <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
              AD
            </div>
          </button>
        </div>
      </header>

      {/* Dynamic Content Area */}
      <div className="flex-1 overflow-hidden relative px-6 py-4">
        <main className="h-full overflow-auto rounded-[2.5rem] glass-panel p-8 shadow-premium">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile Navigation Toggle (Simple for now) */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl z-50 flex items-center justify-center text-2xl"
      >
        {isSidebarOpen ? '✕' : '☰'}
      </button>

      {/* Minimal Sidebar for Mobile Only */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] glass-panel-dark flex flex-col p-8 animate-in fade-in slide-in-from-bottom-10">
           <button onClick={() => setIsSidebarOpen(false)} className="self-end text-white text-3xl mb-12">✕</button>
           <nav className="flex flex-col gap-6">
              {['dashboard', 'projects', 'actors', 'producers'].map(tab => (
                <button 
                  key={tab}
                  className="text-white text-3xl font-black text-left uppercase tracking-tighter hover:text-indigo-400 transition-colors"
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedProject(null);
                    setIsSidebarOpen(false);
                  }}
                >
                  {tab}
                </button>
              ))}
           </nav>
        </div>
      )}
    </div>
  );
}
