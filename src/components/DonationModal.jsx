import { useState, useContext } from 'react';
import { handleAddContribute } from '../actions/contributeAction.js';
import { ContractContext } from '../providers/ContractProvider.jsx';


const DonationModal = ({ isOpen, onClose, campaignId }) => {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { contractAddress } = useContext(ContractContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    setIsLoading(true);
    
    try {
      await handleAddContribute(parseFloat(amount), campaignId, contractAddress, onClose);
      // Reset form
      setAmount('');
      setMessage('');
    } catch (error) {
      console.error('Error al hacer la donación:', error);
      
      let errorMessage = 'Error al procesar la donación. Por favor intenta de nuevo.';
      
      if (error.message.includes('no existe en la red')) {
        errorMessage = 'Error: El contrato de la campaña no existe. Por favor, verifica que el ID de la campaña sea correcto.';
      } else if (error.message.includes('no elements in sequence')) {
        errorMessage = 'Error: La wallet no está completamente conectada. Por favor, desconecta y vuelve a conectar tu wallet.';
      }
      
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Hacer Donación</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monto (XLM) *
            </label>
            <input
              type="number"
              step="0.0000001"
              min="0.0000001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-refinance-blue"
              placeholder="0.0000001"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mensaje (opcional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="3"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-refinance-blue"
              placeholder="Comparte un mensaje de apoyo..."
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-refinance-blue text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Procesando...' : 'Donar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DonationModal; 