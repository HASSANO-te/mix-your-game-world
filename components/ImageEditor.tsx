import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';
import { ImageEditState, Translation } from '../types';

interface ImageEditorProps {
  t: Translation;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ t }) => {
  const [state, setState] = useState<ImageEditState>({
    originalImage: null,
    editedImage: null,
    prompt: '',
    isLoading: false,
    error: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ 
            ...prev, 
            originalImage: reader.result as string, 
            editedImage: null,
            error: null 
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setState(prev => ({ ...prev, prompt: e.target.value }));
  };

  const handlePresetClick = (preset: string) => {
    setState(prev => ({ ...prev, prompt: preset }));
  };

  const handleSubmit = async () => {
    if (!state.originalImage || !state.prompt) return;

    setState(prev => ({ ...prev, isLoading: true, error: null, editedImage: null }));

    try {
      const result = await editImageWithGemini(state.originalImage, state.prompt);
      setState(prev => ({ ...prev, editedImage: result, isLoading: false }));
    } catch (err: any) {
      setState(prev => ({ 
          ...prev, 
          isLoading: false, 
          error: err.message || "Failed to generate image. Please try again." 
      }));
    }
  };

  return (
    <section id="editor" className="py-16 bg-white relative">
        {/* Decoration background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 text-9xl rtl:left-auto rtl:right-10">🍬</div>
        <div className="absolute bottom-20 right-20 text-9xl rtl:right-auto rtl:left-20">🍭</div>
        <div className="absolute top-1/2 left-1/4 text-8xl rtl:left-auto rtl:right-1/4">🍫</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-base text-pink-600 font-semibold tracking-wide uppercase">{t.editorTitle}</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {t.editorSubtitle}
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            {t.editorDesc}
          </p>
        </div>

        <div className="bg-pink-50 rounded-3xl shadow-xl overflow-hidden border border-pink-100 p-6 md:p-10">
            
            {/* Input Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Upload Area */}
                <div className="flex flex-col gap-4">
                    <label className="block text-sm font-medium text-gray-700">{t.editorUploadLabel}</label>
                    <div 
                        className={`border-4 border-dashed rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer transition-colors bg-white ${state.originalImage ? 'border-pink-300' : 'border-gray-300 hover:border-pink-400'}`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {state.originalImage ? (
                            <img src={state.originalImage} alt="Original" className="h-full w-full object-contain rounded-xl" />
                        ) : (
                            <div className="text-center p-4">
                                <span className="text-6xl mb-2 block">📷</span>
                                <span className="text-gray-500 font-medium">{t.editorUploadPlaceholder}</span>
                            </div>
                        )}
                        <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            ref={fileInputRef} 
                            onChange={handleFileChange}
                        />
                    </div>
                </div>

                {/* Prompt Area */}
                <div className="flex flex-col gap-4">
                    <label className="block text-sm font-medium text-gray-700">{t.editorPromptLabel}</label>
                    <textarea
                        className="w-full p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none h-40 shadow-sm"
                        placeholder={t.editorPromptPlaceholder}
                        value={state.prompt}
                        onChange={handlePromptChange}
                    />
                    
                    <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.editorIdeasLabel}</span>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {t.editorPresets.map((preset, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => handlePresetClick(preset)}
                                    className="bg-white border border-pink-200 text-pink-600 text-xs px-3 py-1.5 rounded-full hover:bg-pink-50 transition-colors"
                                >
                                    {preset}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button 
                        onClick={handleSubmit}
                        disabled={!state.originalImage || !state.prompt || state.isLoading}
                        className={`mt-auto w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transform transition-all 
                            ${!state.originalImage || !state.prompt || state.isLoading 
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:scale-105 btn-shine'
                            }`}
                    >
                        {state.isLoading ? (
                            <div className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                {t.editorProcessing}
                            </div>
                        ) : t.editorBtn}
                    </button>
                    {state.error && <p className="text-red-500 text-sm mt-2">{state.error}</p>}
                </div>
            </div>

            {/* Results Area */}
            {state.editedImage && (
                <div className="mt-8 pt-8 border-t-2 border-pink-100 animate-fade-in">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t.editorResultTitle}</h3>
                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <div className="relative group w-full md:w-1/2 max-w-md">
                            <div className="absolute top-2 left-2 bg-black/50 text-white px-2 py-1 rounded text-xs font-bold rtl:right-2 rtl:left-auto">{t.editorOriginal}</div>
                            <img src={state.originalImage || ''} alt="Original" className="rounded-2xl shadow-lg border-4 border-white" />
                        </div>
                        <div className="text-4xl text-pink-300 rtl:rotate-180">➜</div>
                        <div className="relative group w-full md:w-1/2 max-w-md">
                            <div className="absolute top-2 left-2 bg-pink-600 text-white px-2 py-1 rounded text-xs font-bold rtl:right-2 rtl:left-auto">{t.editorRemixed}</div>
                            <img src={state.editedImage} alt="Edited" className="rounded-2xl shadow-lg border-4 border-pink-400" />
                            <a 
                                href={state.editedImage} 
                                download="candy-remix.png"
                                className="absolute bottom-4 right-4 bg-white text-pink-600 px-4 py-2 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors rtl:left-4 rtl:right-auto"
                            >
                                ⬇ {t.editorDownload}
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default ImageEditor;
