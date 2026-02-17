
import React, { useState, useMemo } from 'react';
import { AcademicProject, ProjectType, Typography, Palette } from '../types';

interface Props {
  project: AcademicProject;
  onBack: () => void;
}

const Dashboard: React.FC<Props> = ({ project, onBack }) => {
  const [viewMode, setViewMode] = useState<'A4' | 'LIST'>('A4');

  const themeStyles = useMemo(() => {
    let fontFamily = 'Inter';
    if (project.typography === Typography.CLASSIC_SERIF) fontFamily = "'Playfair Display', serif";
    if (project.typography === Typography.SCIENTIFIC) fontFamily = "'Inter', sans-serif";
    
    let primaryColor = '#0f172a';
    if (project.palette === Palette.SCIENTIFIC_GREEN) primaryColor = '#064e3b';
    if (project.palette === Palette.INSTITUTIONAL_WINE) primaryColor = '#4c0519';

    return { fontFamily, primaryColor };
  }, [project]);

  const isA4Type = project.type !== ProjectType.PRESENTATION;

  return (
    <div className="fixed inset-0 bg-slate-100 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-[#0f172a] text-white flex flex-col p-6 z-50">
        <div className="flex items-center space-x-3 mb-10">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <span className="font-bold serif italic">AcademiaGen</span>
        </div>

        <div className="flex-grow space-y-6 overflow-y-auto pr-2 custom-scrollbar">
          <section>
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Informações</h3>
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-200 leading-tight">{project.title}</div>
              <div className="text-[10px] text-slate-400">{project.author}</div>
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Navegação</h3>
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-2 bg-white/5 rounded-lg text-xs font-bold text-slate-200">
                Páginas de Conteúdo ({project.pages.length})
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-white/5 rounded-lg text-xs font-bold text-slate-400">
                Referências Bibliográficas
              </button>
            </div>
          </section>

          <section className="bg-white/5 p-4 rounded-xl border border-white/10">
             <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Resumo IA</h3>
             <p className="text-[10px] text-slate-300 leading-relaxed italic">{project.abstract}</p>
          </section>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
          <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-xs shadow-xl flex items-center justify-center space-x-2">
            <span>Baixar em PDF</span>
          </button>
          <button className="w-full py-3 bg-slate-800 text-white rounded-xl font-bold text-xs hover:bg-slate-700">
            Exportar PPTX / DOCX
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow overflow-y-auto bg-slate-200/50 flex flex-col items-center py-12 px-8">
        <div className="max-w-screen-xl w-full flex flex-col items-center space-y-12">
          
          {/* Cover Page */}
          <div className={`${isA4Type ? 'w-[794px] min-h-[1123px]' : 'w-full aspect-video'} bg-white shadow-2xl rounded-sm p-20 flex flex-col items-center justify-center text-center relative overflow-hidden`} style={{ fontFamily: themeStyles.fontFamily }}>
             <div className="absolute top-0 left-0 w-full h-3" style={{ backgroundColor: themeStyles.primaryColor }}></div>
             <div className="z-10 space-y-10">
               <div className="text-sm font-bold tracking-[0.4em] text-slate-300 uppercase">Trabalho Técnico Científico</div>
               <h1 className="text-6xl font-bold leading-tight" style={{ color: themeStyles.primaryColor }}>{project.title}</h1>
               <div className="w-24 h-1 mx-auto" style={{ backgroundColor: themeStyles.primaryColor }}></div>
               <p className="text-2xl text-slate-500 italic font-light">{project.author}</p>
             </div>
             {project.coverImageUrl && (
               <div className="absolute inset-0 opacity-[0.05] grayscale pointer-events-none">
                 <img src={project.coverImageUrl} className="w-full h-full object-cover" alt="Cover" />
               </div>
             )}
          </div>

          {/* Dynamic Content Pages */}
          {project.pages.map((page, idx) => (
            <div 
              key={idx} 
              className={`${isA4Type ? 'w-[794px] min-h-[1123px]' : 'w-full aspect-video'} bg-white shadow-2xl rounded-sm p-16 md:p-24 flex flex-col relative`} 
              style={{ fontFamily: themeStyles.fontFamily }}
            >
              {/* Header */}
              <div className="flex justify-between items-baseline mb-12 border-b pb-4 border-slate-100">
                <h2 className="text-3xl font-bold" style={{ color: themeStyles.primaryColor }}>
                  {page.title}
                </h2>
                <span className="text-xs font-mono text-slate-300">PÁG. {page.pageNumber + 1}</span>
              </div>

              {/* Content Grid */}
              <div className={`flex-grow ${project.type === ProjectType.STUDY_NOTEBOOK ? 'grid grid-cols-12 gap-10' : ''}`}>
                <div className={`${project.type === ProjectType.STUDY_NOTEBOOK ? 'col-span-8' : 'w-full'} space-y-8`}>
                   <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg">
                      {page.content.split('\n').map((p, pi) => <p key={pi}>{p}</p>)}
                   </div>
                   
                   {page.reviewQuestions && page.reviewQuestions.length > 0 && (
                     <div className="mt-12 bg-slate-50 p-8 rounded-2xl border-l-4" style={{ borderColor: themeStyles.primaryColor }}>
                       <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Questões de Fixação</h4>
                       <ul className="space-y-3">
                         {page.reviewQuestions.map((q, qi) => (
                           <li key={qi} className="text-sm text-slate-600 flex items-start space-x-3">
                             <span className="font-bold">?</span>
                             <span>{q}</span>
                           </li>
                         ))}
                       </ul>
                     </div>
                   )}
                </div>

                {/* Sidebar for Notebook type (Notes Area) */}
                {project.type === ProjectType.STUDY_NOTEBOOK && (
                  <div className="col-span-4 border-l pl-10 border-slate-100 flex flex-col">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Anotações do Aluno</h4>
                    <div className="flex-grow space-y-6">
                      {Array.from({ length: 15 }).map((_, li) => (
                        <div key={li} className="border-b border-slate-100 h-6"></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Visual Aid Area */}
              {page.visualAidPrompt && (
                <div className="mt-10 pt-10 border-t border-slate-50 flex items-center space-x-6">
                  <div className="w-1/3 aspect-video bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden border">
                    {page.imageUrl ? (
                      <img src={page.imageUrl} className="w-full h-full object-cover" alt="Diagram" />
                    ) : (
                      <div className="p-4 text-center">
                        <div className="text-[8px] text-slate-400 uppercase font-bold tracking-tighter">{page.visualAidPrompt}</div>
                      </div>
                    )}
                  </div>
                  <div className="w-2/3">
                    <p className="text-[10px] text-slate-400 italic">Fig. {idx + 1}: Proposta de diagrama científico para apoiar a compreensão do tema central desta página.</p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* References Page */}
          <div className={`${isA4Type ? 'w-[794px] min-h-[1123px]' : 'w-full aspect-video'} bg-slate-50 shadow-2xl rounded-sm p-24 flex flex-col`} style={{ fontFamily: themeStyles.fontFamily }}>
            <h2 className="text-2xl font-bold mb-10 border-b pb-4" style={{ color: themeStyles.primaryColor }}>Referências Bibliográficas</h2>
            <ul className="space-y-4">
              {project.references.map((ref, i) => (
                <li key={i} className="text-xs text-slate-500 font-mono leading-relaxed">
                  <span className="font-bold text-slate-900">[{i+1}]</span> {ref}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
