
import React, { useState } from 'react';
import { AcademicProject, UserPreferences, ImageSource, ProjectType } from './types';
import { GeminiService } from './services/geminiService';
import Wizard from './components/Wizard';
import Dashboard from './components/Dashboard';
import Header from './components/Header';

const App: React.FC = () => {
  const [step, setStep] = useState<'selection' | 'dashboard'>('selection');
  const [project, setProject] = useState<AcademicProject | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');

  const handleStartProcess = async (prefs: UserPreferences) => {
    setLoading(true);
    setProgress(5);
    setStatus('Iniciando analisador estrutural...');
    
    try {
      // Step 1: Text Analysis and Generation
      const structured = await GeminiService.analyzeAndGenerate(prefs);
      setProgress(60);
      setStatus('Estrutura de páginas gerada com sucesso.');

      // Step 2: Visual Content Generation (Optional but high impact)
      if (prefs.imageSource !== ImageSource.NONE) {
        setStatus('Gerando capa e diagramas acadêmicos...');
        
        const cover = await GeminiService.generateVisual(`Academic book cover for ${structured.title}`);
        if(cover) structured.coverImageUrl = cover;
        setProgress(80);

        // Generate visuals for first 3 pages/slides
        for(let i = 0; i < Math.min(structured.pages.length, 3); i++) {
          const visual = await GeminiService.generateVisual(structured.pages[i].visualAidPrompt || structured.pages[i].title);
          if(visual) structured.pages[i].imageUrl = visual;
        }
      }

      setProgress(100);
      setStatus('Finalizando publicação científica...');
      
      setTimeout(() => {
        setProject(structured);
        setStep('dashboard');
        setLoading(false);
      }, 800);

    } catch (error) {
      console.error(error);
      alert("Erro crítico no motor de geração. Tente reduzir o conteúdo ou simplificar o pedido.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {step === 'selection' && <Header />}
      
      <main className={`flex-grow ${step === 'selection' ? 'container mx-auto px-4 py-12' : ''}`}>
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
            <div className="w-24 h-24 border-8 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-800 serif italic mb-2">Processando Conhecimento</h2>
              <p className="text-slate-500 font-medium animate-pulse">{status}</p>
              <div className="mt-6 w-64 bg-slate-200 h-1.5 rounded-full overflow-hidden mx-auto">
                <div className="bg-slate-900 h-full transition-all duration-700" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          </div>
        ) : step === 'selection' ? (
          <Wizard onStart={handleStartProcess} />
        ) : (
          project && <Dashboard project={project} onBack={() => setStep('selection')} />
        )}
      </main>

      {step === 'selection' && (
        <footer className="py-10 text-center text-slate-400 text-xs border-t border-slate-200 bg-white">
          AcademiaGen v2.0 • Plataforma Brasileira de Automação de Conteúdo Científico
        </footer>
      )}
    </div>
  );
};

export default App;
