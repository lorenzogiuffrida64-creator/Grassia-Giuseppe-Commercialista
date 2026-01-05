
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronRight, 
  Cpu, 
  TrendingUp, 
  Scale, 
  Users,
  Mail,
  Phone,
  User,
  MessageSquare,
  MapPin,
  BookOpen,
  Calculator,
  Rocket,
  HeartHandshake,
  Lock,
  LayoutDashboard,
  LogOut,
  Search,
  Filter,
  UserPlus,
  RotateCcw,
  Calendar,
  Bell,
  ChevronDown,
  Trash2,
  CheckCircle2,
  Clock,
  Loader2,
  AlertCircle,
  FileEdit,
  Eye,
  X,
  Menu,
  Save
} from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import { TestimonialsColumn } from './components/Testimonials';
import { Testimonial } from './types';

const API_URL = 'https://script.google.com/macros/s/AKfycbyHY7dWtPYHIrCcsixY3t9XNWMMFG5ddKsphrItLbmfGF6zKshyMiNf-Vjimk_YYP-j/exec';
const CACHE_DURATION = 5000;

// Helper function to escape HTML
function escapeHtml(text: string) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML.replace(/'/g, '&apos;');
}

// --- DATA ---
const testimonials: Testimonial[] = [
  {
    name: "Marco Rossi",
    role: "CEO, TechInnovate",
    text: "Giuseppe ha trasformato il nostro modo di gestire il fisco. Competenza rara e visione moderna.",
    image: "https://picsum.photos/seed/marco/200/200"
  },
  {
    name: "Elena Bianchi",
    role: "Fondatrice, Onlus Arcobaleno",
    text: "La sua specializzazione nel terzo settore è stata fondamentale per la nostra riforma statutaria.",
    image: "https://picsum.photos/seed/elena/200/200"
  },
  {
    name: "Luigi Verdi",
    role: "Professionista Libero",
    text: "Un consulente che capisce davvero le esigenze di chi lavora in proprio. Sempre disponibile.",
    image: "https://picsum.photos/seed/luigi/200/200"
  },
  {
    name: "Sofia Esposito",
    role: "Manager, GreenSolutions",
    text: "Professionalità e precisione millimetrica. Giuseppe è il partner ideale per ogni azienda.",
    image: "https://picsum.photos/seed/sofia/200/200"
  }
];

// --- COMPONENTS ---

const Nav: React.FC<{ setView: (v: 'home' | 'servizi' | 'login' | 'dashboard') => void; currentView: string }> = ({ setView, currentView }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-white/60 border-b border-slate-200/20 transition-all duration-300 gpu">
    <div 
      className="text-xl font-bold tracking-tighter flex items-center gap-2 group cursor-pointer"
      onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
    >
      <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 font-bold">
        G
      </div>
      <span className="hidden sm:inline font-bold transition-colors duration-300 group-hover:text-blue-600">Giuseppe Grassia</span>
    </div>
    <div className="flex gap-2 sm:gap-4 md:gap-8 items-center text-sm font-semibold text-slate-600">
      <button
        onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className={`relative py-2 px-1 sm:px-2 transition-all duration-300 hover:text-blue-600 ${currentView === 'home' ? 'text-blue-600' : ''}`}
      >
        Home
      </button>
      <button
        onClick={() => { setView('servizi'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className={`relative py-2 px-1 sm:px-2 transition-all duration-300 hover:text-blue-600 ${currentView === 'servizi' ? 'text-blue-600' : ''}`}
      >
        Servizi
      </button>
      <button
        onClick={() => setView('login')}
        className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border-2 transition-all duration-300 text-xs sm:text-sm ${currentView === 'login' || currentView === 'dashboard' ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white border-slate-100 hover:border-blue-200 hover:text-blue-600'}`}
      >
        <Lock size={14} className={`${currentView === 'login' || currentView === 'dashboard' ? 'text-white' : 'text-blue-600'} hidden xs:block`} />
        <span className="whitespace-nowrap">Area Soci</span>
      </button>
      <a
        href="#contatti"
        onClick={(e) => {
          if (currentView !== 'home') {
            e.preventDefault();
            setView('home');
            setTimeout(() => {
               document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          } else {
            e.preventDefault();
            document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="hidden sm:flex px-4 sm:px-6 py-2 sm:py-2.5 bg-slate-900 text-white rounded-full hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/30 hover:[transform:scale(1.05)] transition-all duration-300 active:scale-95 text-center items-center justify-center text-xs sm:text-sm"
      >
        Contattaci
      </a>
    </div>
  </nav>
);

const Sidebar = ({ setView, selectedSection, setSelectedSection, requestCount, isOpen, onClose }: any) => {
  const sidebarClasses = `
    w-64 bg-white border-r border-slate-100 h-screen fixed left-0 top-0 pt-10 pb-8 px-6 flex flex-col z-[60]
    transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    lg:translate-x-0
  `;

  return (
    <>
      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={sidebarClasses}>
        <div 
          className="text-2xl font-bold tracking-tighter flex items-center gap-3 mb-12 cursor-pointer group"
          onClick={() => { setView('home'); onClose(); }}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform font-bold">
            G
          </div>
          <span className="font-serif-italic italic">Studio Portale</span>
        </div>

        <div className="space-y-1 mb-8">
          <div className="px-3 mb-4 text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Gestione</div>
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'requests', icon: MessageSquare, label: 'Richieste Form', badge: (requestCount || 0).toString() },
            { id: 'customers', icon: Users, label: 'Contatti Salvati' },
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => { setSelectedSection(item.id); onClose(); }}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${selectedSection === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30 translate-x-1' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={selectedSection === item.id ? 'text-white' : 'text-slate-400'} />
                {item.label}
              </div>
              {item.badge && (
                <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${selectedSection === item.id ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-1">
          <button 
            onClick={() => { setView('home'); onClose(); }}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-red-500 bg-red-50/50 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} /> Disconnetti
          </button>
        </div>
      </aside>
    </>
  );
};

const DashboardContent = ({
  requests,
  isLoading,
  onDelete,
  onMarkCompleted,
  onSaveContact,
  onToggleSidebar,
  selectedIds,
  toggleSelection,
  selectAll,
  clearSelection,
  setNotesModal,
  handleBulkDelete,
  handleBulkMarkCompleted,
  handleBulkSaveContacts
}: any) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Handler for opening note modal
  const onAddNote = (rowId: number, senderName: string) => {
    const currentRequest = requests.find((r: any) => r.rowId === rowId);
    setNotesModal({ rowId, senderName, currentNote: currentRequest?.Note || '' });
  };

  const filteredRequests = useMemo(() => {
    let result = requests || [];
    
    // Status Filter
    if (statusFilter === 'in-attesa') {
      result = result.filter((r: any) => !r.status || r.status === 'IN ATTESA');
    } else if (statusFilter === 'gestita') {
      result = result.filter((r: any) => r.status === 'GESTITA');
    } else if (statusFilter === 'today') {
      const todayStr = new Date().toDateString();
      result = result.filter((r: any) => new Date(r.Data).toDateString() === todayStr);
    }

    // Search Filter
    if (searchTerm.trim()) {
      const s = searchTerm.toLowerCase();
      result = result.filter((r: any) => 
        (r['Nome completo']?.toLowerCase() || '').includes(s) || 
        (r['E-mail']?.toLowerCase() || '').includes(s) ||
        (r['Recapito']?.toLowerCase() || '').includes(s)
      );
    }
    
    return result;
  }, [requests, searchTerm, statusFilter]);

  const stats = useMemo(() => {
    const yesterday = new Date(Date.now() - 24*60*60*1000);
    return {
      total: requests?.length || 0,
      new: (requests || []).filter((r: any) => new Date(r.Data) > yesterday).length,
      pending: (requests || []).filter((r: any) => !r.status || r.status === 'IN ATTESA').length,
      managed: (requests || []).filter((r: any) => r.status === 'GESTITA').length
    };
  }, [requests]);

  const [previewData, setPreviewData] = useState<{ message: string, sender: string } | null>(null);

  return (
    <div className="flex-1 min-h-screen bg-slate-50/50 lg:ml-64 transition-all duration-300">
      {/* Mobile Top Nav */}
      <div className="lg:hidden sticky top-0 z-50 bg-white backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between shadow-sm">
        <button onClick={onToggleSidebar} className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors active:scale-95">
          <Menu size={24} />
        </button>
        <div className="font-bold tracking-tighter text-blue-600">Studio Portale</div>
        <div className="w-8" /> {/* Spacer */}
      </div>

      <div className="p-4 sm:p-6 lg:p-10 space-y-6 lg:space-y-10">
        {/* Message Preview Modal */}
        <AnimatePresence>
          {previewData && (
            <div className="message-modal" onClick={() => setPreviewData(null)}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="modal-content" 
                onClick={e => e.stopPropagation()}
              >
                <div className="modal-header">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">Messaggio da {previewData.sender}</h3>
                  <button onClick={() => setPreviewData(null)} className="close-btn text-slate-400 hover:text-slate-900 transition-colors active:scale-95">
                    <X size={24} />
                  </button>
                </div>
                <div className="modal-body">
                  <p className="whitespace-pre-wrap">{previewData.message}</p>
                </div>
                <div className="modal-footer">
                  <button 
                    onClick={() => setPreviewData(null)} 
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95"
                  >
                    Chiudi
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-slate-900">Panoramica Richieste</h1>
            <p className="text-slate-500 font-medium mt-1 md:mt-2 text-sm md:text-base">Gestisci i contatti arrivati dal modulo del sito web.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-slate-400 active:scale-95">
                <Bell size={20} />
                {stats.pending > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
          {[
            { label: 'Richieste Totali', value: stats.total, trend: '+12%', sub: 'Caricate dal database', icon: MessageSquare },
            { label: 'Nuovi (24h)', value: stats.new, trend: '+8.5%', sub: 'Da processare', icon: UserPlus },
            { label: 'In Attesa', value: stats.pending, trend: '-2.0%', sub: 'Stato: IN ATTESA', icon: Clock, trendDown: true },
            { label: 'Gestite', value: stats.managed, trend: '+14.2%', sub: 'Stato: GESTITA', icon: CheckCircle2 },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-4 sm:p-5 md:p-6 lg:p-8 rounded-2xl md:rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                <span className="text-[10px] sm:text-xs md:text-xs lg:text-sm font-bold text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</span>
                <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                  <stat.icon size={18} className="sm:w-[19px] sm:h-[19px] md:w-5 md:h-5 lg:w-[22px] lg:h-[22px]" />
                </div>
              </div>
              <div className="flex items-baseline gap-2 md:gap-2.5 lg:gap-3">
                <span className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-black tracking-tighter text-slate-900">{stat.value}</span>
                <span className={`flex items-center gap-1 text-[10px] md:text-[11px] font-black px-2 py-1 rounded-lg ${stat.trendDown ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-600'}`}>
                  {stat.trendDown ? '↓' : '↑'} {stat.trend}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs md:text-xs text-slate-400 mt-2 sm:mt-3 md:mt-3 lg:mt-4 font-bold leading-tight">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[2rem] sm:rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-6 md:p-8 lg:p-10 border-b border-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-2xl font-black tracking-tight">Richieste Recenti</h3>
              <p className="text-slate-400 text-xs sm:text-sm md:text-sm font-medium mt-1 md:mt-1.5">Visualizza e gestisci le sottomissioni del modulo contatti.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative w-full sm:w-auto">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Cerca..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-64 pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-[background-color,box-shadow] duration-200" 
                />
              </div>
              <div className="relative w-full sm:w-auto">
                <Filter size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full sm:w-44 pl-14 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-[background-color,box-shadow] duration-200 appearance-none cursor-pointer"
                >
                  <option value="all">Tutti gli stati</option>
                  <option value="in-attesa">In Attesa</option>
                  <option value="gestita">Gestite</option>
                  <option value="today">Oggi</option>
                </select>
                <ChevronDown size={14} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
          
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
              <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Caricamento dati in corso...</p>
            </div>
          ) : (
            <>
            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {filteredRequests.map((row: any, i: number) => {
                const dateObj = new Date(row.Data);
                const months = ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
                const formattedDate = !isNaN(dateObj.getTime())
                  ? `${dateObj.getDate().toString().padStart(2, '0')} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`
                  : 'N/D';

                return (
                  <div key={row.rowId || i} className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-bold text-slate-900 text-base mb-1">{row['Nome completo'] || 'Senza Nome'}</div>
                        <div className="text-xs text-slate-400">{formattedDate}</div>
                      </div>
                      <span className={`status-badge ${row.status === 'GESTITA' ? 'status-gestita' : 'status-attesa'}`}>
                        {row.status || 'IN ATTESA'}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-slate-600 mb-3">
                      <div className="flex items-center gap-2">
                        <Mail size={14} className="text-slate-400 shrink-0" />
                        <span className="break-all">{row['E-mail'] || 'N/D'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-slate-400 shrink-0" />
                        <span>{row.Recapito || 'N/D'}</span>
                      </div>
                      {row.Messaggio && (
                        <div className="pt-2 border-t border-slate-100">
                          <button
                            onClick={() => setPreviewData({ message: row.Messaggio, sender: row['Nome completo'] })}
                            className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 rounded-lg text-xs font-bold transition-all active:scale-95 w-full justify-center"
                          >
                            <Eye size={14} /> Vedi Messaggio
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => onSaveContact(row.rowId, row['Nome completo'])}
                        className="action-btn flex items-center justify-center gap-1 py-2.5 text-xs"
                        disabled={row.Salvato === 'SI'}
                        style={row.Salvato === 'SI' ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                        title={row.Salvato === 'SI' ? "Contatto salvato" : "Salva contatto"}
                      >
                        {row.Salvato === 'SI' ? '✓' : <Save size={14} />}
                        <span className="hidden sm:inline">Salva</span>
                      </button>
                      <button
                        onClick={() => onAddNote(row.rowId, row['Nome completo'])}
                        title="Aggiungi nota"
                        className="action-btn note-btn flex items-center justify-center gap-1 py-2.5 text-xs"
                      >
                        <FileEdit size={14} />
                        <span className="hidden sm:inline">Nota</span>
                      </button>
                      <button
                        onClick={() => onMarkCompleted(row.rowId)}
                        disabled={row.status === 'GESTITA'}
                        style={row.status === 'GESTITA' ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                        title="Segna come gestita"
                        className="action-btn complete-btn flex items-center justify-center gap-1 py-2.5 text-xs"
                      >
                        <CheckCircle2 size={14} />
                        <span className="hidden sm:inline">Completa</span>
                      </button>
                      <button
                        onClick={() => onDelete(row.rowId, row['Nome completo'])}
                        title="Elimina richiesta"
                        className="action-btn delete-btn flex items-center justify-center gap-1 py-2.5 text-xs"
                      >
                        <Trash2 size={14} />
                        <span className="hidden sm:inline">Elimina</span>
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredRequests.length === 0 && (
                <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                  Nessuna richiesta trovata.
                </div>
              )}
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-[10px] sm:text-[11px] md:text-xs font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">
                    <th className="px-3 py-5 md:py-6 w-12">
                      <input
                        type="checkbox"
                        checked={selectedIds.size === filteredRequests.length && filteredRequests.length > 0}
                        onChange={(e) => e.target.checked ? selectAll(filteredRequests) : clearSelection()}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6">Data</th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6">Mittente</th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6">Recapito</th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6">Messaggio</th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6 text-center">Stato</th>
                    <th className="px-4 sm:px-6 md:px-8 lg:px-10 py-5 md:py-6 text-right">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredRequests.map((row: any, i: number) => {
                    const dateObj = new Date(row.Data);
                    const months = ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
                    const formattedDate = !isNaN(dateObj.getTime()) 
                      ? `${dateObj.getDate().toString().padStart(2, '0')} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`
                      : 'N/D';

                    return (
                      <tr key={row.rowId || i} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-3 py-4 md:py-5">
                          <input
                            type="checkbox"
                            checked={selectedIds.has(row.rowId)}
                            onChange={() => toggleSelection(row.rowId)}
                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7 text-sm md:text-sm font-bold text-slate-900 whitespace-nowrap">
                          {formattedDate}
                        </td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm md:text-sm font-black text-slate-900">{row['Nome completo'] || 'Senza Nome'}</span>
                            <span className="text-xs md:text-xs text-slate-400">{row['E-mail'] || ''}</span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7 text-sm md:text-sm font-bold text-slate-500 whitespace-nowrap">{row.Recapito || ''}</td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7 text-sm md:text-sm font-bold text-slate-500">
                          {row.Messaggio ? (
                            <button 
                              onClick={() => setPreviewData({ message: row.Messaggio, sender: row['Nome completo'] })}
                              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 rounded-lg text-xs font-bold transition-all active:scale-95"
                            >
                              <Eye size={14} /> Preview
                            </button>
                          ) : 'N/D'}
                        </td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7 text-center">
                          <span className={`status-badge ${row.status === 'GESTITA' ? 'status-gestita' : 'status-attesa'}`}>
                            {row.status || 'IN ATTESA'}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-5 md:py-6 lg:py-7 text-right">
                          <div className="flex items-center justify-end gap-1 lg:opacity-0 lg:group-hover:opacity-100 lg:pointer-events-none lg:group-hover:pointer-events-auto transition-opacity duration-200">
                            <button 
                              onClick={() => onSaveContact(row.rowId, row['Nome completo'])}
                              className="action-btn"
                              disabled={row.Salvato === 'SI'}
                              style={row.Salvato === 'SI' ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                              title={row.Salvato === 'SI' ? "Contatto salvato" : "Salva contatto"}
                            >
                              {row.Salvato === 'SI' ? '✓' : <Save size={16} />}
                            </button>
                            <button 
                              onClick={() => onAddNote(row.rowId, row['Nome completo'])}
                              title="Aggiungi nota" 
                              className="action-btn note-btn"
                            >
                              <FileEdit size={16} />
                            </button>
                            <button 
                              onClick={() => onMarkCompleted(row.rowId)}
                              disabled={row.status === 'GESTITA'}
                              style={row.status === 'GESTITA' ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                              title="Segna come gestita" 
                              className="action-btn complete-btn"
                            >
                              <CheckCircle2 size={16} />
                            </button>
                            <button 
                              onClick={() => onDelete(row.rowId, row['Nome completo'])}
                              title="Elimina richiesta" 
                              className="action-btn delete-btn"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredRequests.length === 0 && (
                     <tr>
                       <td colSpan={7} className="px-10 py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                          Nessuna richiesta trovata.
                       </td>
                     </tr>
                  )}
                </tbody>
              </table>
            </div>
            </>
          )}
        </div>
      </div>

      {/* Bulk Actions Floating Bar */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-4 z-50 animate-in slide-in-from-bottom-5">
          <span className="font-bold text-sm">{selectedIds.size} selezionat{selectedIds.size === 1 ? 'o' : 'i'}</span>
          <div className="flex gap-2">
            <button
              onClick={handleBulkDelete}
              className="px-3 py-2 bg-red-500 hover:bg-red-600 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors active:scale-95"
            >
              <Trash2 size={14} /> Elimina
            </button>
            <button
              onClick={handleBulkMarkCompleted}
              className="px-3 py-2 bg-green-500 hover:bg-green-600 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors active:scale-95"
            >
              <CheckCircle2 size={14} /> Completa
            </button>
            <button
              onClick={handleBulkSaveContacts}
              className="px-3 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center gap-2 text-sm font-semibold transition-colors active:scale-95"
            >
              <Save size={14} /> Salva
            </button>
          </div>
          <button onClick={clearSelection} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

const LoginView = ({ setView }: any) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Grassia123') {
      setView('dashboard');
    } else {
      setError('Password non corretta. Riprova.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 bg-slate-50/30">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[3.5rem] p-12 shadow-2xl border border-slate-100 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-[50px] group-hover:bg-blue-600/10 transition-colors"></div>
        <div className="text-center mb-10 space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl mx-auto flex items-center justify-center text-white shadow-2xl shadow-blue-500/30 mb-6 group-hover:rotate-6 transition-transform">
            <Lock size={36} />
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-slate-900">Area Soci</h2>
          <p className="text-slate-500 font-medium">Portale riservato. Inserisci la password per continuare.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Access Token</label>
            <div className="relative">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input 
                type="password" 
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-[background-color,border-color,box-shadow] duration-200 font-bold text-slate-900"
              />
            </div>
            {error && <motion.p initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="text-red-500 text-xs font-black mt-2 pl-1 uppercase tracking-widest">{error}</motion.p>}
          </div>
          <button 
            type="submit"
            className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-lg hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            Accedi <ArrowRight size={20} />
          </button>
        </form>
        <div className="mt-12 text-center">
          <button 
            onClick={() => setView('home')}
            className="text-slate-400 text-sm font-bold hover:text-blue-600 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            <RotateCcw size={14} /> Torna alla Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const ContactSection = ({ formData, handleInputChange, handleSubmit, isSubmitting, isSuccess, error, onReset }: any) => {
    const { scrollYProgress } = useScroll();
    const springConfig = { damping: 40, stiffness: 150, mass: 1 };
    const smoothProgress = useSpring(scrollYProgress, springConfig);
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "0px 0px 200px 0px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    };

    return (
        <section id="contatti" className="py-24 sm:py-32 md:py-40 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto gpu">
        <motion.div 
          {...fadeInUp}
          className="bg-white rounded-[2rem] md:rounded-[3.5rem] shadow-2xl shadow-blue-500/5 overflow-hidden border border-slate-100 flex flex-col md:flex-row gpu"
        >
          <div className="bg-gradient-to-br from-slate-950 to-indigo-950 p-6 sm:p-10 md:p-12 text-white md:w-2/5 flex flex-col justify-between relative overflow-hidden gpu">
            <motion.div 
              style={{ y: useTransform(smoothProgress, [0.7, 1], [-20, 20]) }}
              className="absolute -right-8 -top-8 opacity-5 text-[10rem] md:text-[15rem] font-bold select-none gpu pointer-events-none"
            >
              @
            </motion.div>

            <div className="relative z-10 space-y-8 sm:space-y-10 gpu">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold italic font-serif-italic tracking-tight leading-tight">Inizia ora.</h2>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed font-medium">
                Ogni grande impresa inizia con una consulenza preparata. Raccontaci i tuoi obiettivi e definiamo insieme la rotta.
              </p>
              
              <div className="space-y-6 sm:space-y-8 gpu">
                <a href="mailto:giuseppegrassia.commercialista@gmail.com" className="flex items-center gap-4 sm:gap-6 group cursor-pointer transition-all duration-300 hover:translate-x-2">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300 shrink-0 gpu font-bold">
                    <Mail size={22} className="text-blue-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-blue-400 uppercase font-black tracking-[0.2em]">Email</div>
                    <div className="text-lg sm:text-xl md:text-lg lg:text-xl xl:text-2xl font-bold break-words leading-tight group-hover:text-blue-400 transition-colors">giuseppegrassia.commercialista@gmail.com</div>
                  </div>
                </a>
                <a href="tel:3475543430" className="flex items-center gap-4 sm:gap-6 group cursor-pointer transition-all duration-300 hover:translate-x-2 gpu">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300 shrink-0 gpu font-bold">
                    <Phone size={22} className="text-blue-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-[10px] text-blue-400 uppercase font-black tracking-[0.2em]">Telefono</div>
                    <div className="text-base sm:text-lg font-bold group-hover:text-blue-400 transition-colors">3475543430</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 sm:gap-6 group cursor-pointer transition-all duration-300 hover:translate-x-2 gpu">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300 shrink-0 gpu font-bold">
                    <MapPin size={22} className="text-blue-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-[10px] text-blue-400 uppercase font-black tracking-[0.2em]">Sede</div>
                    <div className="text-base sm:text-lg font-bold group-hover:text-blue-400 transition-colors">Via Pola, 19, 95127 Catania CT</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-16 sm:pt-20 text-[10px] text-slate-500 uppercase tracking-widest font-black relative z-10 gpu">
              © 2024 Studio Giuseppe Grassia.
            </div>
          </div>

          <div className="p-8 sm:p-12 md:p-16 md:w-3/5 bg-white gpu relative">
            <AnimatePresence>
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center text-center p-12 space-y-6"
                >
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight">Messaggio inviato!</h3>
                  <div id="responseMessage">
                    <p className="text-slate-500 font-medium text-lg leading-relaxed px-6">
                      Grazie, la tua richiesta è stata correttamente inviata! Riceverai risposta in 2-4 giorni lavorativi!
                    </p>
                  </div>
                  <button 
                    onClick={onReset}
                    className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all"
                  >
                    Invia un altro messaggio
                  </button>
                </motion.div>
              )}
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-4 text-red-600"
                >
                  <AlertCircle size={24} />
                  <p className="font-bold text-sm">Scusaci, c'è stato un errore. Per favore riprova.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form id="subscriptionForm" className="space-y-6 sm:space-y-8 gpu" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={12} className="text-blue-500" /> Nome Completo
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Es. Mario Rossi" 
                    className="w-full px-6 py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-[background-color,border-color,box-shadow] duration-200 font-medium text-slate-900"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="email" className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Mail size={12} className="text-blue-500" /> Email Aziendale
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="mario@azienda.it" 
                    className="w-full px-6 py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-[background-color,border-color,box-shadow] duration-200 font-medium text-slate-900"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label htmlFor="phone" className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Phone size={12} className="text-blue-500" /> Recapito
                </label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+39 3XX 0000000" 
                  className="w-full px-6 py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-all font-medium text-slate-900"
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="message" className="text-xs font-black text-slate-400 uppercase tracking-widest font-sans">Messaggio</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4} 
                  placeholder="Descrivi brevemente la tua situazione fiscale o societaria..." 
                  className="w-full px-6 py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-[background-color,border-color,box-shadow] duration-200 resize-none font-medium text-slate-900"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 sm:py-6 bg-slate-950 text-white rounded-xl sm:rounded-[1.25rem] font-bold text-lg hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-500/30 hover:[transform:scale(1.02)] transition-all duration-300 active:scale-95 flex items-center justify-center gap-4 group gpu disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>Mandando... <Loader2 className="w-6 h-6 animate-spin" /></>
                ) : (
                  <>Manda richiesta <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
              <div id="responseMessage"></div>
            </form>
          </div>
        </motion.div>
      </section>
    );
};

const HomePage = ({ setView }: any) => {
  const { scrollYProgress } = useScroll();
  const springConfig = { damping: 40, stiffness: 150, mass: 1 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);
  
  const heroTextY = useTransform(smoothProgress, [0, 0.3], [0, -30]);
  const heroImageY = useTransform(smoothProgress, [0, 0.3], [0, 30]);
  const chiSonoTextBgY = useTransform(smoothProgress, [0.4, 0.7], [50, -50]);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px 200px 0px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1 } },
    viewport: { once: true, margin: "0px 0px 200px 0px" }
  };

  return (
    <>
      <header className="pt-28 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16 min-h-[85vh] lg:min-h-[90vh] relative gpu overflow-visible">
        <motion.div 
          style={{ y: heroTextY }}
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 sm:space-y-8 z-10 gpu overflow-visible"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-100/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Consulenza moderna e strategica
          </div>
          <h1 className="text-[2.75rem] leading-[1.05] sm:text-6xl md:text-8xl sm:leading-[0.9] tracking-tight sm:tracking-tighter text-slate-900 overflow-visible">
            Il tuo successo <br />
            <span className="inline-block py-1 font-serif-italic bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent italic">merita chiarezza</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Trasformiamo la complessità fiscale in una <span className="font-serif-italic text-indigo-600 italic">strategia di crescita</span> per il tuo business e per i tuoi sogni imprenditoriali.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center lg:items-start justify-center lg:justify-start w-full sm:w-auto">
            <a
              href="#contatti"
              className="flex items-center justify-center gap-2 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-[1.25rem] font-bold text-base sm:text-lg shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:[transform:scale(1.05)_translateY(-0.25rem)] transition-all duration-300 active:scale-95 w-full sm:w-auto"
            >
              Inizia Ora <ArrowRight className="w-5 h-5" />
            </a>
            <button
              onClick={() => { setView('servizi'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center justify-center gap-2 px-8 sm:px-10 py-4 sm:py-5 bg-white border border-slate-200 text-slate-900 rounded-[1.25rem] font-bold text-base sm:text-lg hover:bg-slate-50 hover:shadow-xl hover:shadow-slate-200/50 hover:[transform:scale(1.05)_translateY(-0.25rem)] transition-all duration-300 active:scale-95 w-full sm:w-auto"
            >
              Scopri i servizi
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: heroImageY }}
          className="flex-1 w-full max-w-lg lg:max-w-none relative gpu mt-4 lg:mt-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className="aspect-[4/5] rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-blue-600/10 to-purple-700/10 p-1 relative overflow-hidden shadow-2xl animate-float gpu">
            <img 
              src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1000" 
              alt="Professional desk"
              className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 right-4 sm:right-8 bg-white/80 backdrop-blur-xl border border-white/40 p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] shadow-2xl shadow-black/10 gpu">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 font-bold">
                  <TrendingUp size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-base sm:text-lg leading-tight">Gestione ottimizzata</div>
                </div>
              </div>
              <button className="w-full py-3 sm:py-4 bg-slate-900 text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-blue-600 hover:scale-[1.03] hover:shadow-xl transition-all duration-300 active:scale-95 shadow-lg">
                Contattaci
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      <section id="visione" className="py-24 sm:py-32 px-6 md:px-12 relative overflow-hidden gpu">
        <div className="max-w-7xl mx-auto text-center mb-16 sm:mb-24">
          <motion.h2 {...fadeInUp} className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8 tracking-tighter">
            La visione che fa <span className="font-serif-italic text-blue-600 italic">la differenza</span>
          </motion.h2>
          <motion.p {...fadeInUp} className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Non siamo solo contabili. Siamo architetti del tuo patrimonio e consulenti strategici per il tuo domani.
          </motion.p>
        </div>
        <motion.div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          {[
            { title: "Mentalità Tecnologica", description: "Applichiamo l'efficienza dei sistemi digitali avanzati alla consulenza tributaria.", icon: <Cpu className="w-8 h-8 text-blue-600" />, gradient: "from-blue-50/50 to-indigo-50/50" },
            { title: "Focus Strategico", description: "Andiamo oltre la semplice dichiarazione: pianifichiamo ogni mossa per minimizzare il carico fiscale.", icon: <Scale className="w-8 h-8 text-indigo-600" />, gradient: "from-indigo-50/50 to-purple-50/50" },
            { title: "Supporto Umano", description: "La fiducia è il nostro asset principale. Parliamo la tua lingua, rendendo semplice il complesso.", icon: <Users className="w-8 h-8 text-purple-600" />, gradient: "from-purple-50/50 to-pink-50/50" }
          ].map((item, idx) => (
            <motion.div key={idx} variants={fadeInUp} className={`p-10 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br ${item.gradient} border border-white/60 shadow-xl shadow-blue-500/5 hover:scale-[1.05] hover:shadow-blue-500/10 hover:bg-white/80 transition-all duration-500 gpu`}>
              <div className="mb-6 sm:mb-8 bg-white w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 font-bold">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-5 tracking-tight">{item.title}</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium opacity-80">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="chi-sono" className="py-24 sm:py-40 px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden lg:overflow-visible gpu">
        <motion.div style={{ y: chiSonoTextBgY }} className="absolute -left-12 -top-10 text-[10rem] sm:text-[14rem] font-bold text-slate-200/40 select-none -z-10 tracking-tighter gpu">STUDIO</motion.div>
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-20 items-center">
          <motion.div {...fadeInUp} className="relative gpu">
            <div className="aspect-square rounded-[2.5rem] sm:rounded-[3.5rem] bg-gradient-to-br from-blue-100 to-indigo-100 p-2 overflow-hidden shadow-2xl gpu">
              <img src="https://i.im.ge/2026/01/04/B4sCyS.Gemini-Generated-Image-daz6lodaz6lodaz6.png" alt="Giuseppe Grassia" className="w-full h-full object-cover rounded-[2rem] sm:rounded-[3rem]" />
            </div>
          </motion.div>
          <motion.div {...fadeInUp} className="space-y-6 sm:space-y-8 lg:pl-10 gpu text-center lg:text-left">
            <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px]">La mia storia</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">Giuseppe <span className="font-serif-italic text-blue-600 italic">Grassia</span></h2>
            <div className="space-y-4 sm:space-y-6 text-slate-600 leading-relaxed text-base sm:text-lg font-medium">
              <p>In gioventù il mio sguardo era rivolto alle tecnologie: ho studiato elettronica e sono stato ufficiale nell'Arma delle Trasmissioni.</p>
              <p>Oggi, specializzato in <strong>tributario</strong> e <strong>terzo settore</strong>, metto questa doppia anima al servizio di professionisti e imprese.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 sm:py-40 px-6 md:px-12 bg-white/40 overflow-hidden relative gpu">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10">
          <motion.div {...fadeInUp} className="gpu text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 sm:mb-10 leading-[1.2] sm:leading-[1.1] tracking-tighter text-slate-900">
              La voce di chi <br />
              <span className="font-serif-italic text-indigo-600 italic">ha scelto chiarezza</span>
            </h2>
            <div className="space-y-4 sm:space-y-6">
              {[
                'Trasparenza in ogni operazione',
                'Riduzione del rischio fiscale',
                'Partner strategico per lo sviluppo'
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-4 text-lg sm:text-xl font-bold text-slate-800 tracking-tight group cursor-default">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 border border-blue-50 shrink-0 font-bold">
                    <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="group-hover:text-blue-600 transition-colors duration-300">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 h-[600px] sm:h-[850px] relative justify-items-center gpu w-full">
            <TestimonialsColumn testimonials={testimonials.slice(0, 2)} duration={22} />
            <TestimonialsColumn testimonials={testimonials.slice(2, 4)} duration={18} className="hidden sm:block mt-32" />
          </div>
        </div>
      </section>
    </>
  );
};

const ServiziPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px 200px 0px" },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  };

  const services = [
    {
      id: "contabilita",
      title: "Contabilità e Bilancio",
      subtitle: "La storia economica della tua azienda",
      icon: <BookOpen className="w-10 h-10" />,
      items: [
        { label: "Gestione Contabilità", desc: "Ordinaria, Semplificata e Forfettaria per ogni dimensione d'impresa." },
        { label: "Redazione Bilancio", desc: "Documentazione annuale certificata per banche e stakeholder." },
        { label: "Libri Sociali", desc: "Tenuta a norma di Libro Giornale, Inventari e registri IVA." },
        { label: "Fatturazione Elettronica", desc: "Gestione SDI e conservazione sostitutiva a norma." }
      ]
    },
    {
      id: "fiscale",
      title: "Consulenza Fiscale",
      subtitle: "Pagare il giusto, rispettando le regole",
      icon: <Calculator className="w-10 h-10" />,
      items: [
        { label: "Dichiarazioni Fiscali", desc: "Unico, 730, IVA, IRAP per società, ditte e privati." },
        { label: "Pianificazione Fiscale", desc: "Tax Planning strategic per ottimizzare il carico fiscale." },
        { label: "Versamento Imposte", desc: "Conteggio e predisposizione modelli F24 (IMU, TARI, INPS)." },
        { label: "Contenzioso Tributario", desc: "Difesa strategica contro accertamenti e cartelle esattoriali." }
      ]
    },
    {
      id: "aziendale",
      title: "Consulenza Societaria",
      subtitle: "Supporto strategico per la crescita",
      icon: <Rocket className="w-10 h-10" />,
      items: [
        { label: "Avvio Start-up", desc: "Scelta forma giuridica (SRL, SNC, Ditta) e apertura P.IVA." },
        { label: "Operazioni Straordinarie", desc: "Fusioni, scissioni, trasformazioni e liquidazioni." },
        { label: "Business Plan", desc: "Controllo di gestione e analisi dei costi per il successo." }
      ]
    },
    {
      id: "privati",
      title: "Servizi per i Privati",
      subtitle: "Supporto CAF e Patronato dedicato",
      icon: <HeartHandshake className="w-10 h-10" />,
      items: [
        { label: "Contratti Locazione", desc: "Stesura e registrazione contratti abitativi e commerciali." },
        { label: "Successioni", desc: "Gestione pratiche ereditarie e volture catastali." },
        { label: "Colf e Badanti", desc: "Gestione buste paga e contributi per lavoratori domestici." }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-16 sm:mb-20">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4 sm:space-y-6">
          <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px]">Competenze d'eccellenza</span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter">
            Catalogo dei <span className="font-serif-italic text-blue-600 italic">Servizi</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Una gamma completa di soluzioni professionali per guidare la tua attività verso la massima efficienza fiscale e societaria.
          </p>
        </motion.div>
      </section>
      <section className="px-6 md:px-12 max-w-7xl mx-auto space-y-8 sm:space-y-12">
        {services.map((service) => (
          <motion.div key={service.id} {...fadeInUp} className="group relative bg-white rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-xl shadow-blue-500/5 overflow-hidden flex flex-col lg:flex-row transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 gpu">
            <div className="lg:w-1/3 bg-gradient-to-br from-slate-50 to-blue-50/30 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100 transition-colors duration-500 group-hover:from-blue-50/50 group-hover:to-white">
              <div className="space-y-4 sm:space-y-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-lg shadow-blue-500/10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 font-bold">{service.icon}</div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 group-hover:text-blue-600 transition-colors duration-300">{service.title}</h3>
                  <p className="text-blue-600/70 text-sm sm:text-base font-serif-italic italic font-semibold">{service.subtitle}</p>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 p-8 sm:p-12 md:p-16 grid sm:grid-cols-2 gap-6 md:gap-12 bg-white">
              {service.items.map((item, i) => (
                <div key={i} className="space-y-2 sm:space-y-3 group/item cursor-default">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 transition-all duration-300 group-hover/item:scale-150 shrink-0"></div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg tracking-tight group-hover/item:text-blue-600 transition-colors duration-300">{item.label}</h4>
                  </div>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium transition-colors duration-300 group-hover/item:text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      <section className="py-24 sm:py-40 px-6 md:px-12 bg-slate-50/30 overflow-hidden relative gpu mt-16 sm:mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10">
          <motion.div {...fadeInUp} className="gpu text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 sm:mb-10 leading-[1.2] sm:leading-[1.1] tracking-tighter text-slate-900">
              Eccellenza confermata <br />
              <span className="font-serif-italic text-blue-600 italic">dai nostri partner</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-500 font-medium leading-relaxed mb-8 sm:mb-10">
              La qualità della nostra consulenza si riflette nei successi dei clienti che seguiamo ogni giorno. Scopri perché i professionisti scelgono lo Studio Grassia.
            </p>
            <div className="space-y-4 sm:space-y-6">
              {[
                'Affidabilità certificata dai clienti',
                'Approccio su misura per ogni settore',
                'Supporto costante e proattivo'
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-4 text-lg sm:text-xl font-bold text-slate-800 tracking-tight group cursor-default">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 border border-blue-50 shrink-0 font-bold">
                    <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <span className="group-hover:text-blue-600 transition-colors duration-300">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16 h-[600px] sm:h-[850px] relative justify-items-center gpu w-full">
            <TestimonialsColumn testimonials={testimonials.slice(0, 2)} duration={22} />
            <TestimonialsColumn testimonials={testimonials.slice(2, 4)} duration={18} className="hidden sm:block mt-32" />
          </div>
        </div>
      </section>
    </div>
  );
}

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'servizi' | 'login' | 'dashboard'>('home');
  const [selectedSection, setSelectedSection] = useState('overview');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [requests, setRequests] = useState<any[]>([]);
  const [isDashboardLoading, setIsDashboardLoading] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState<{message: string, type: 'success'|'error'|'loading'} | null>(null);

  // Notes modal state
  const [notesModal, setNotesModal] = useState<{rowId: number, senderName: string, currentNote: string} | null>(null);

  // Bulk selection state
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  // REFS for controlling the load cycle to avoid infinite dependency loops
  const loadingInProgress = useRef(false);
  const lastLoadTimestamp = useRef(0);

  // Helper: Show toast notification
  const showToast = useCallback((message: string, type: 'success'|'error'|'loading') => {
    setToast({ message, type });
    if (type !== 'loading') {
      setTimeout(() => setToast(null), 3000);
    }
  }, []);

  // Helper: Toggle selection
  const toggleSelection = useCallback((rowId: number) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  }, []);

  // Helper: Select all filtered requests
  const selectAll = useCallback((filteredRequests: any[]) => {
    setSelectedIds(new Set(filteredRequests.map(r => r.rowId)));
  }, []);

  // Helper: Clear selection
  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const loadRequests = useCallback(async (force = false) => {
    const now = Date.now();
    if (!force && loadingInProgress.current) return;
    if (!force && (now - lastLoadTimestamp.current) < CACHE_DURATION) return;

    loadingInProgress.current = true;
    setIsDashboardLoading(true);
    try {
      // Use standard fetch for GET, GAS expects specific handling of redirects which browser fetch does by default
      const response = await fetch(`${API_URL}?t=${now}`, {
        method: 'GET',
        redirect: 'follow'
      });
      const result = await response.json();
      if (result.status === 'success') {
        setRequests(result.data || []);
        lastLoadTimestamp.current = now;
      }
    } catch (error) {
      console.error('Errore caricamento:', error);
    } finally {
      setIsDashboardLoading(false);
      loadingInProgress.current = false;
    }
  }, []);

  useEffect(() => {
    if (view === 'dashboard') {
      loadRequests(true);
      const interval = setInterval(() => loadRequests(false), 30000);
      return () => clearInterval(interval);
    }
  }, [view, loadRequests]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    try {
      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(formData)
      });
      
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ACTIONS IMPLEMENTATION

  const deleteRequest = async (rowId: number, senderName: string) => {
    if (!confirm(`Eliminare la richiesta di ${senderName}?\n\nQuesta azione è irreversibile.`)) {
      return;
    }

    try {
      showToast('Eliminando richiesta...', 'loading');
      // Optimistic update
      setRequests(prev => prev.filter(r => r.rowId !== rowId));

      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          action: 'delete',
          rowId: parseInt(rowId.toString())
        })
      });

      showToast('✓ Richiesta eliminata!', 'success');
      // Reload to confirm server state
      loadRequests(true);

    } catch (error) {
      console.error('Errore:', error);
      showToast('Errore durante l\'eliminazione', 'error');
      loadRequests(true); // Revert on error
    }
  };

  const addNoteToRequest = async (rowId: number, senderName: string, note: string) => {
    if (!note || note.trim() === '') return;

    try {
      setNotesModal(null); // Close modal immediately
      showToast('Salvando nota...', 'loading');
      // Optimistic update
      setRequests(prev => prev.map(r =>
        r.rowId === rowId ? { ...r, Notes: note.trim() } : r
      ));

      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          action: 'addNote',
          rowId: parseInt(rowId.toString()),
          note: escapeHtml(note.trim())
        })
      });

      showToast('✓ Nota salvata!', 'success');
      loadRequests(true);

    } catch (error) {
      console.error('Errore:', error);
      showToast('Errore durante il salvataggio', 'error');
      loadRequests(true); // Revert on error
    }
  };

  const saveContact = async (rowId: number, senderName: string) => {
    if (!confirm(`Salvare ${senderName} nei contatti?`)) return;

    try {
      showToast('Salvando contatto...', 'loading');
      // Optimistic update
      setRequests(prev => prev.map(r =>
        r.rowId === rowId ? { ...r, Salvato: 'SI' } : r
      ));

      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          action: 'saveContact',
          rowId: parseInt(rowId.toString())
        })
      });

      showToast('✓ Contatto salvato!', 'success');
      loadRequests(true);

    } catch (error) {
      console.error('Errore:', error);
      showToast('Errore durante il salvataggio', 'error');
      loadRequests(true); // Revert on error
    }
  };

  const markAsCompleted = async (rowId: number) => {
    if (!confirm('Segnare questa richiesta come gestita?')) return;

    try {
      showToast('Aggiornando stato...', 'loading');
      // Optimistic update
      setRequests(prev => prev.map(r =>
        r.rowId === rowId ? { ...r, status: 'GESTITA' } : r
      ));

      await fetch(API_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          action: 'update',
          rowId: parseInt(rowId.toString()),
          column: 'status',
          value: 'GESTITA'
        })
      });

      showToast('✓ Richiesta completata!', 'success');
      loadRequests(true);

    } catch (error) {
      console.error('Errore:', error);
      showToast('Errore durante l\'aggiornamento', 'error');
      loadRequests(true); // Revert on error
    }
  };

  // BULK ACTIONS
  const handleBulkDelete = async () => {
    if (!confirm(`Eliminare ${selectedIds.size} richieste selezionate?\n\nQuesta azione è irreversibile.`)) return;

    const count = selectedIds.size;
    showToast(`Eliminando ${count} richieste...`, 'loading');

    try {
      // Optimistic update
      setRequests(prev => prev.filter(r => !selectedIds.has(r.rowId)));

      const promises = Array.from(selectedIds).map(rowId =>
        fetch(API_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ action: 'delete', rowId: parseInt(rowId.toString()) })
        })
      );

      await Promise.all(promises);

      clearSelection();
      showToast(`✓ ${count} richieste eliminate!`, 'success');
      loadRequests(true);
    } catch (error) {
      console.error('Errore:', error);
      loadRequests(true);
      showToast('Errore durante l\'eliminazione', 'error');
    }
  };

  const handleBulkMarkCompleted = async () => {
    const count = selectedIds.size;
    showToast(`Aggiornando ${count} richieste...`, 'loading');

    try {
      // Optimistic update
      setRequests(prev => prev.map(r =>
        selectedIds.has(r.rowId) ? { ...r, status: 'GESTITA' } : r
      ));

      const promises = Array.from(selectedIds).map(rowId =>
        fetch(API_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({
            action: 'update',
            rowId: parseInt(rowId.toString()),
            column: 'status',
            value: 'GESTITA'
          })
        })
      );

      await Promise.all(promises);

      clearSelection();
      showToast(`✓ ${count} richieste completate!`, 'success');
      loadRequests(true);
    } catch (error) {
      console.error('Errore:', error);
      loadRequests(true);
      showToast('Errore durante l\'aggiornamento', 'error');
    }
  };

  const handleBulkSaveContacts = async () => {
    const count = selectedIds.size;
    showToast(`Salvando ${count} contatti...`, 'loading');

    try {
      // Optimistic update
      setRequests(prev => prev.map(r =>
        selectedIds.has(r.rowId) ? { ...r, Salvato: 'SI' } : r
      ));

      const promises = Array.from(selectedIds).map(rowId =>
        fetch(API_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ action: 'saveContact', rowId: parseInt(rowId.toString()) })
        })
      );

      await Promise.all(promises);

      clearSelection();
      showToast(`✓ ${count} contatti salvati!`, 'success');
      loadRequests(true);
    } catch (error) {
      console.error('Errore:', error);
      loadRequests(true);
      showToast('Errore durante il salvataggio', 'error');
    }
  };

  const resetContactForm = () => {
    setIsSuccess(false);
    setError(false);
  };

  // Notes Modal Component
  const NotesModal = () => {
    const [note, setNote] = useState(notesModal?.currentNote || '');

    if (!notesModal) return null;

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-900/50 z-[100] flex items-center justify-center p-4"
          onClick={() => setNotesModal(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Note per {notesModal.senderName}</h3>
              <button
                onClick={() => setNotesModal(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-slate-400" />
              </button>
            </div>
            <div className="p-6">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Aggiungi una nota per questo contatto..."
                className="w-full h-40 p-4 border border-slate-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-900"
                autoFocus
              />
            </div>
            <div className="p-6 border-t border-slate-100 flex gap-3 justify-end">
              <button
                onClick={() => setNotesModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
              >
                Annulla
              </button>
              <button
                onClick={() => addNoteToRequest(notesModal.rowId, notesModal.senderName, note)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
              >
                <Save size={16} /> Salva Nota
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="relative min-h-screen text-slate-900 selection:bg-blue-100 selection:text-blue-900 gpu font-sans">
      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
          {toast.message}
        </div>
      )}

      {/* Notes Modal */}
      <NotesModal />

      {view !== 'dashboard' && (
        <>
          <AnimatedBackground />
          <Nav setView={setView} currentView={view} />
        </>
      )}

      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomePage setView={setView} />
              <ContactSection 
                formData={formData} 
                handleInputChange={handleInputChange} 
                handleSubmit={handleSubmit}
                isSubmitting={isSubmitting}
                isSuccess={isSuccess}
                error={error}
                onReset={resetContactForm}
              />
            </motion.div>
          )}
          {view === 'servizi' && (
            <motion.div key="servizi" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <ServiziPage />
              <ContactSection 
                formData={formData} 
                handleInputChange={handleInputChange} 
                handleSubmit={handleSubmit}
                isSubmitting={isSubmitting}
                isSuccess={isSuccess}
                error={error}
                onReset={resetContactForm}
              />
            </motion.div>
          )}
          {view === 'login' && (
            <motion.div key="login" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}>
              <LoginView setView={setView} />
            </motion.div>
          )}
          {view === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-screen bg-slate-50/50">
              <Sidebar 
                setView={setView} 
                selectedSection={selectedSection} 
                setSelectedSection={setSelectedSection} 
                requestCount={requests?.length || 0}
                isOpen={isMobileSidebarOpen}
                onClose={() => setIsMobileSidebarOpen(false)}
              />
              <DashboardContent
                requests={requests}
                isLoading={isDashboardLoading}
                onDelete={deleteRequest}
                onMarkCompleted={markAsCompleted}
                onSaveContact={saveContact}
                onToggleSidebar={() => setIsMobileSidebarOpen(true)}
                selectedIds={selectedIds}
                toggleSelection={toggleSelection}
                selectAll={selectAll}
                clearSelection={clearSelection}
                setNotesModal={setNotesModal}
                handleBulkDelete={handleBulkDelete}
                handleBulkMarkCompleted={handleBulkMarkCompleted}
                handleBulkSaveContacts={handleBulkSaveContacts}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {view !== 'dashboard' && (
        <>
          <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto gpu">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-12">
              <div className="space-y-4 text-center">
                 <span className="text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px]">La nostra sede</span>
                 <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Dove <span className="font-serif-italic text-blue-600 italic">trovarci</span></h2>
              </div>
              <div className="flex items-center gap-4 text-slate-500 font-medium bg-white px-8 py-4 rounded-2xl shadow-sm border border-slate-100">
                <MapPin className="text-blue-600" /> VIA POLA, 19 — 95127 CATANIA (CT)
              </div>
            </div>
            <div className="w-full h-[450px] rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border border-white bg-slate-100 gpu group">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3539.5963352352633!2d15.098165076110671!3d37.51684112697574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1313fcc8466dc229%3A0xee178b3c22dd1adb!2sVia%20Pola%2C%2019%2C%2095127%20Catania%20CT!5e1!3m2!1sit!2sit!4v1767440815335!5m2!1sit!2sit" width="100%" height="100%" style={{ border: 0 }} allowFullScreen={true} loading="lazy" title="Sede Studio Giuseppe Grassia"></iframe>
            </div>
          </section>

          <footer className="py-20 px-6 border-t border-slate-100 text-center text-slate-400 text-sm bg-white/40 gpu">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="font-black text-slate-900 text-2xl tracking-tighter italic font-serif-italic cursor-pointer" onClick={() => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                Giuseppe Grassia
              </div>
              <div className="flex gap-10 font-bold uppercase tracking-widest text-[10px]">
                <a href="#" className="hover:text-blue-600">Privacy</a>
                <a href="#" className="hover:text-blue-600">Cookie</a>
              </div>
              <div className="font-medium opacity-60 italic transition-opacity hover:opacity-100 duration-300">
                Via Pola, 19, 95127 Catania CT — P.IVA IT01234567890
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
