import React, { useState } from 'react';
import { Producer } from '../types';
import { Search, Building2, User, Phone, Mail, Globe, MapPin, Plus, X, Briefcase, ExternalLink, MoreHorizontal } from 'lucide-react';

interface ProducerListProps {
  producers: Producer[];
  onAddProducer: (producer: Producer) => void;
  onUpdateProducer: (producer: Producer) => void;
}

const ProducerList: React.FC<ProducerListProps> = ({ producers, onAddProducer, onUpdateProducer }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [newProducer, setNewProducer] = useState<Partial<Producer>>({
    companyName: '',
    contactName: '',
    phone: '',
    email: ''
  });

  const filteredProducers = producers.filter(p => 
    p.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.contactName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProducer.companyName && newProducer.contactName) {
      onAddProducer({
        id: `pr${Date.now()}`,
        companyName: newProducer.companyName,
        contactName: newProducer.contactName,
        phone: newProducer.phone || '',
        email: newProducer.email || '',
        location: newProducer.location,
        website: newProducer.website,
        notes: newProducer.notes,
        logoUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(newProducer.companyName)}&background=random`
      });
      setShowAddModal(false);
      setNewProducer({ companyName: '', contactName: '', phone: '', email: '' });
    }
  };

  const handleWhatsApp = (phone: string, name: string) => {
    const url = `https://wa.me/${phone}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Producer Companies</h2>
           <p className="text-gray-500 mt-1">Directory of production houses and clients.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-semibold"
        >
          <Plus size={20} />
          <span>Add New Company</span>
        </button>
      </div>

      <div className="flex items-center bg-white border border-gray-200 rounded-xl px-5 py-3 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 w-full md:max-w-md transition-all">
        <Search className="text-gray-400 mr-3" size={20} />
        <input 
          type="text"
          placeholder="Search companies or contacts..." 
          className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400 text-base"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducers.map(producer => (
          <div key={producer.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full overflow-hidden">
             
             {/* Header */}
             <div className="h-24 bg-gradient-to-r from-gray-50 to-indigo-50/50 p-6 flex justify-between items-start relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Building2 size={64} className="text-indigo-900" />
                </div>
             </div>

             {/* Content */}
             <div className="px-6 pb-6 flex-1 flex flex-col -mt-10">
                <div className="w-20 h-20 rounded-2xl bg-white p-1 shadow-md mb-4 flex items-center justify-center">
                    {producer.logoUrl ? (
                         <img src={producer.logoUrl} alt={producer.companyName} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                         <div className="w-full h-full bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl">
                             {producer.companyName.substring(0, 2).toUpperCase()}
                         </div>
                    )}
                </div>

                <div className="flex justify-between items-start mb-1">
                     <h3 className="font-bold text-lg text-gray-900 leading-tight">{producer.companyName}</h3>
                     {producer.website && (
                         <a href={producer.website} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-600 transition-colors">
                             <ExternalLink size={16} />
                         </a>
                     )}
                </div>
                
                {producer.location && (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
                        <MapPin size={12} /> {producer.location}
                    </div>
                )}

                <div className="space-y-3 mt-2 flex-1">
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                        <div className="mt-0.5 text-indigo-500"><User size={16} /></div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-bold text-gray-500 uppercase">Contact Person</p>
                            <p className="text-sm font-semibold text-gray-800 truncate">{producer.contactName}</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={() => handleWhatsApp(producer.phone, producer.contactName)}
                            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-100 text-xs font-bold"
                        >
                            <Phone size={14} /> Call / WA
                        </button>
                        <a 
                            href={`mailto:${producer.email}`}
                            className="flex items-center justify-center gap-2 p-2.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors border border-blue-100 text-xs font-bold"
                        >
                            <Mail size={14} /> Email
                        </a>
                    </div>
                </div>

                {producer.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                         <p className="text-xs text-gray-500 italic line-clamp-2">"{producer.notes}"</p>
                    </div>
                )}
             </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-800">Add Producer Company</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 bg-gray-50 p-2 rounded-full hover:bg-gray-100 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="overflow-y-auto p-8 space-y-5">
              <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Company Name <span className="text-rose-500">*</span></label>
                  <input required className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                      placeholder="e.g. Creative Productions"
                      value={newProducer.companyName || ''} onChange={e => setNewProducer({...newProducer, companyName: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact Person <span className="text-rose-500">*</span></label>
                      <input required className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                          placeholder="Name"
                          value={newProducer.contactName || ''} onChange={e => setNewProducer({...newProducer, contactName: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</label>
                      <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                          placeholder="966..."
                          value={newProducer.phone || ''} onChange={e => setNewProducer({...newProducer, phone: e.target.value})} />
                  </div>
              </div>

              <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</label>
                  <input type="email" className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                      placeholder="contact@company.com"
                      value={newProducer.email || ''} onChange={e => setNewProducer({...newProducer, email: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-5">
                   <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Website</label>
                      <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                          placeholder="https://..."
                          value={newProducer.website || ''} onChange={e => setNewProducer({...newProducer, website: e.target.value})} />
                  </div>
                  <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Location</label>
                      <input className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" 
                          placeholder="City / Area"
                          value={newProducer.location || ''} onChange={e => setNewProducer({...newProducer, location: e.target.value})} />
                  </div>
              </div>

               <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">Notes</label>
                  <textarea className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white text-gray-900" rows={3}
                      placeholder="Additional details..."
                      value={newProducer.notes || ''} onChange={e => setNewProducer({...newProducer, notes: e.target.value})} />
              </div>

              <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                  Save Company
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProducerList;