/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';

interface ApiKeyModalProps {
  isOpen: boolean;
  currentApiKey: string | null;
  onSave: (apiKey: string) => void;
  onClose: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, currentApiKey, onSave, onClose }) => {
  const [apiKeyInput, setApiKeyInput] = useState('');

  useEffect(() => {
    setApiKeyInput(currentApiKey || '');
  }, [currentApiKey, isOpen]);

  if (!isOpen) {
    return null;
  }
  
  const handleSave = () => {
    if (apiKeyInput.trim()) {
        onSave(apiKeyInput.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fade-in" aria-modal="true" role="dialog">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 w-full max-w-lg mx-4 flex flex-col gap-6 relative shadow-2xl shadow-blue-500/10">
        <h2 className="text-2xl font-bold text-gray-100">Configurar Chave de API do Google Gemini</h2>
        <p className="text-gray-400">
          Para usar os recursos de IA, você precisa fornecer sua própria Chave de API do Google Gemini. Você pode obter uma chave gratuitamente no Google AI Studio.
        </p>

        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            <label htmlFor="api-key-input" className="block text-sm font-medium text-gray-300 mb-2">Sua Chave de API</label>
            <input
              id="api-key-input"
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Cole sua chave aqui"
              className="w-full bg-gray-900 border border-gray-600 text-gray-200 rounded-lg p-3 text-base focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            />
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:underline mt-2 inline-block">
              Obter uma Chave de API &rarr;
            </a>
        </form>

        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="text-center bg-white/10 border border-white/20 text-gray-200 font-semibold py-2 px-5 rounded-md transition-all duration-200 ease-in-out hover:bg-white/20 hover:border-white/30 active:scale-95 text-base"
          >
            Fechar
          </button>
          <button
            onClick={handleSave}
            disabled={!apiKeyInput.trim()}
            className="bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed"
          >
            Salvar Chave
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
