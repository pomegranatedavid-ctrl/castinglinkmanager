import React from 'react';
import { LayoutDashboard, Users, Clapperboard, Briefcase } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'projects', label: 'Projects', icon: <Clapperboard size={20} /> },
    { id: 'actors', label: 'Actor Database', icon: <Users size={20} /> },
    { id: 'producers', label: 'Producer Companies', icon: <Briefcase size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-20 md:hidden transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        fixed inset-y-0 left-0 top-16 z-30 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out border-t border-slate-800
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:top-0 h-[calc(100vh-4rem)] md:h-auto shadow-xl
      `}>
        <div className="py-6">
          <div className="px-6 mb-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Main Menu</p>
          </div>
          <nav className="space-y-1 px-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 group
                  ${activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <div className={`${activeTab === item.id ? 'text-white' : 'text-slate-500 group-hover:text-white transition-colors'}`}>
                    {item.icon}
                </div>
                <span className="font-medium tracking-wide">{item.label}</span>
                {activeTab === item.id && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-300"></div>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-slate-900/50 backdrop-blur border-t border-slate-800">
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-slate-800 p-2 rounded-lg transition-colors -mx-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm shadow-inner ring-2 ring-slate-700">
              AM
            </div>
            <div>
              <p className="text-sm font-bold text-slate-200">Admin Manager</p>
              <p className="text-xs text-slate-500">Riyadh Office</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;