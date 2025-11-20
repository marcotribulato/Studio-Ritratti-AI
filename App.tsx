import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleGrid } from './components/StyleGrid';
import { Loader } from './components/Loader';
import { generateEditedImage } from './services/geminiService';
import { AppStep, StyleOption } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.UPLOAD);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((base64: string) => {
    setOriginalImage(base64);
    setStep(AppStep.CONFIGURE);
    setError(null);
  }, []);

  const handleStyleSelect = (style: StyleOption) => {
    setSelectedStyleId(style.id);
    setPrompt(style.promptSnippet);
  };

  const handleReset = () => {
    setStep(AppStep.UPLOAD);
    setOriginalImage(null);
    setGeneratedImage(null);
    setPrompt('');
    setSelectedStyleId(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!originalImage || !prompt) return;

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateEditedImage(originalImage, prompt);
      setGeneratedImage(result);
      setStep(AppStep.RESULT);
    } catch (err: any) {
      setError(err.message || "Si è verificato un errore durante la generazione.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ritratto-ai-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow flex flex-col max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 flex items-center gap-3 animate-fade-in">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Step 1: Upload */}
        {step === AppStep.UPLOAD && (
          <div className="max-w-2xl mx-auto w-full mt-8 animate-fade-in-up">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Ritratti Professionali con l'IA
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Carica un selfie e trasformalo in una foto profilo perfetta per LinkedIn, 
                CV o social media. O usa la tua immaginazione per modificarlo.
              </p>
            </div>
            <ImageUploader onImageSelect={handleImageSelect} />
            
            {/* Examples / Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900">Business & LinkedIn</h3>
                <p className="text-sm text-slate-500 mt-1">Ideale per LinkedIn e CV. Abiti eleganti e sfondi professionali.</p>
              </div>
               <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900">Editing Libero</h3>
                <p className="text-sm text-slate-500 mt-1">"Aggiungi filtro vintage", "Rimuovi lo sfondo"...</p>
              </div>
               <div className="text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900">Veloce</h3>
                <p className="text-sm text-slate-500 mt-1">Risultati professionali in pochi secondi.</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Configure */}
        {step === AppStep.CONFIGURE && originalImage && !isGenerating && (
          <div className="grid lg:grid-cols-12 gap-8 mt-4 animate-fade-in">
            {/* Left Column: Preview */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                 <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                    <h3 className="text-sm font-medium text-slate-500 mb-3 uppercase tracking-wider">Originale</h3>
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-slate-100 relative group">
                      <img 
                        src={originalImage} 
                        alt="Original upload" 
                        className="w-full h-full object-cover"
                      />
                      <button 
                        onClick={handleReset}
                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Cambia foto"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                 </div>
              </div>
            </div>

            {/* Right Column: Controls */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Scegli uno stile</h2>
                <p className="text-slate-600 mb-6">Seleziona un preset professionale per iniziare.</p>
                <StyleGrid selectedStyleId={selectedStyleId} onSelect={handleStyleSelect} />
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-slate-50 px-3 text-sm text-slate-500">OPPURE PERSONALIZZA</span>
                </div>
              </div>

              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
                  Descrivi le modifiche desiderate
                </label>
                <textarea
                  id="prompt"
                  rows={4}
                  className="w-full p-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow shadow-sm text-slate-700 placeholder-slate-400"
                  placeholder="Esempio: 'Aggiungi un filtro retrò', 'Rimuovi la persona sullo sfondo', oppure 'Trasformalo in una foto per LinkedIn'..."
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    // Deselect presets if user types manually (optional UX choice)
                    if (!selectedStyleId) {
                       // Keep it null
                    }
                  }}
                />
              </div>

              <div className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  className={`w-full py-4 px-6 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold shadow-lg transition-all transform active:scale-[0.99]
                    ${prompt.trim() 
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }
                  `}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  Genera Foto
                </button>
                <p className="text-center text-xs text-slate-400 mt-3">
                  L'IA genererà una nuova versione della tua immagine. Il processo richiede circa 5-10 secondi.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isGenerating && (
           <div className="flex-grow flex flex-col items-center justify-center animate-fade-in">
             <Loader />
           </div>
        )}

        {/* Step 3: Result */}
        {step === AppStep.RESULT && generatedImage && originalImage && (
          <div className="mt-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => setStep(AppStep.CONFIGURE)}
                className="flex items-center text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Indietro
              </button>
              <button 
                onClick={handleReset}
                className="text-sm text-slate-500 hover:text-slate-800"
              >
                Nuova Immagine
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               {/* Result Image */}
              <div className="bg-white p-2 rounded-2xl shadow-lg border border-slate-200 order-1 md:order-2">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-50">
                   <img 
                    src={generatedImage} 
                    alt="Generated result" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                   <button
                    onClick={handleDownload}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Scarica Risultato
                  </button>
                </div>
              </div>

              {/* Original & Details */}
              <div className="flex flex-col gap-6 order-2 md:order-1">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-lg text-slate-900 mb-4">Dettagli Modifica</h3>
                  
                  <div className="mb-4">
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prompt Utilizzato</span>
                     <p className="text-sm text-slate-700 mt-1 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
                      "{prompt}"
                     </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                     <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Immagine Originale</span>
                     <div className="mt-2 w-32 h-40 rounded-lg overflow-hidden border border-slate-200">
                       <img src={originalImage} className="w-full h-full object-cover" alt="mini original" />
                     </div>
                  </div>
                </div>
                
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                  <h4 className="font-bold text-indigo-900 mb-2">Ti piace il risultato?</h4>
                  <p className="text-sm text-indigo-700 mb-4">
                    Puoi provare a modificare il prompt per affinare i dettagli. Clicca "Indietro" per mantenere l'immagine originale e cambiare lo stile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">
            Studio Ritratti AI &copy; {new Date().getFullYear()}. Prodotto da Marco Tribulato.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;