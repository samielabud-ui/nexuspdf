
import React, { useState, useRef } from 'react';
import { ProjectType, CreationMode, ImageSource, Typography, Palette, UserPreferences } from '../types';

interface Props {
  onStart: (prefs: UserPreferences) => void;
}

const Wizard: React.FC<Props> = ({ onStart }) => {
  const [prefs, setPrefs] = useState<UserPreferences>({
    type: ProjectType.EBOOK,
    mode: CreationMode.PRESERVE,
    imageSource: ImageSource.HYBRID,
    inputText: '',
    pageCount: 10,
    typography: Typography.CLASSIC_SERIF,
    palette: Palette.ACADEMIC_BLUE
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prefs.inputText.trim()) return alert("Conteúdo obrigatório.");
    onStart(prefs);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
      <div className="md:w-1/3 bg-[#0f172a] p-12 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-4xl font-bold mb-6 serif italic leading-tight">AcademiaGen SaaS</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Plataforma científica para criação automatizada de documentos de alta performance.
          </p>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/10">
              <span className="block text-xs font-bold text-slate-500 uppercase mb-1">Diferencial</span>
              <p className="text-sm">Sistema de chunking inteligente com preservação terminológica ABNT.</p>
            </div>
          </div>
        </div>
        <div className="text-[10px] text-slate-500 font-mono">v2.0 PREVIEW • SCIENTIFIC ENGINE</div>
      </div>

      <form onSubmit={handleSubmit} className="md:w-2/3 p-10 space-y-8 bg-white max-h-[85vh] overflow-y-auto">
        {/* Project Type */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tipo de Projeto</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: ProjectType.EBOOK, label: 'Ebook', icon: '📘' },
              { id: ProjectType.PRESENTATION, label: 'Slides', icon: '📽️' },
              { id: ProjectType.STUDY_NOTEBOOK, label: 'Apostila', icon: '📓' },
              { id: ProjectType.DOCUMENT, label: 'Artigo', icon: '📄' },
            ].map(t => (
              <button
                key={t.id} type="button"
                onClick={() => setPrefs({...prefs, type: t.id})}
                className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center justify-center space-y-2 ${prefs.type === t.id ? 'border-slate-900 bg-slate-50' : 'border-slate-100'}`}
              >
                <span className="text-2xl">{t.icon}</span>
                <span className="text-xs font-bold">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Configuration Row */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Número de Páginas/Slides</label>
            <div className="flex items-center space-x-4">
              <input 
                type="range" min="5" max="50" step="1"
                className="flex-grow accent-slate-900"
                value={prefs.pageCount}
                onChange={(e) => setPrefs({...prefs, pageCount: parseInt(e.target.value)})}
              />
              <span className="w-12 text-center font-bold text-slate-900">{prefs.pageCount}</span>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Modo de Inteligência</label>
            <select 
              className="w-full p-3 bg-slate-50 border-none rounded-xl text-sm font-bold"
              value={prefs.mode}
              onChange={(e) => setPrefs({...prefs, mode: e.target.value as CreationMode})}
            >
              <option value={CreationMode.PRESERVE}>Preservar Fielmente</option>
              <option value={CreationMode.GENERATE_NEW}>Expandir Conhecimento</option>
            </select>
          </div>
        </div>

        {/* Input Text */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Conteúdo de Referência</label>
            <button 
              type="button" onClick={() => fileInputRef.current?.click()}
              className="text-[10px] font-bold text-blue-600 hover:underline"
            >
              Upload PDF/TXT
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept=".txt,.md" onChange={(e) => {
              const file = e.target.files?.[0];
              if(file) {
                const reader = new FileReader();
                reader.onload = (ev) => setPrefs({...prefs, inputText: ev.target?.result as string});
                reader.readAsText(file);
              }
            }} />
          </div>
          <textarea
            className="w-full h-32 p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-slate-900 outline-none text-sm font-mono"
            placeholder="Cole o texto acadêmico ou tema aqui..."
            value={prefs.inputText}
            onChange={(e) => setPrefs({...prefs, inputText: e.target.value})}
          />
        </div>

        {/* Styling Row */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Paleta de Cores</label>
            <div className="flex space-x-2">
              {[
                { id: Palette.ACADEMIC_BLUE, color: '#0f172a' },
                { id: Palette.SCIENTIFIC_GREEN, color: '#064e3b' },
                { id: Palette.MINIMAL_BW, color: '#000000' },
                { id: Palette.INSTITUTIONAL_WINE, color: '#4c0519' },
              ].map(p => (
                <button
                  key={p.id} type="button"
                  onClick={() => setPrefs({...prefs, palette: p.id})}
                  className={`w-8 h-8 rounded-full border-2 ${prefs.palette === p.id ? 'border-slate-900 ring-2 ring-slate-200' : 'border-transparent'}`}
                  style={{ backgroundColor: p.color }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tipografia</label>
            <select 
              className="w-full p-2 bg-slate-50 border-none rounded-lg text-xs font-bold"
              value={prefs.typography}
              onChange={(e) => setPrefs({...prefs, typography: e.target.value as Typography})}
            >
              <option value={Typography.CLASSIC_SERIF}>Serifada Clássica</option>
              <option value={Typography.MODERN_SANS}>Sans Moderna</option>
              <option value={Typography.SCIENTIFIC}>Artigo Científico</option>
              <option value={Typography.TEXTBOOK}>Livro Didático</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all"
        >
          Gerar Projeto Acadêmico
        </button>
      </form>
    </div>
  );
};

export default Wizard;
