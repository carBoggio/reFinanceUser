import { useState } from 'react';
import DonationModal from './DonationModal.jsx';

const DonateButton = ({ campaignId, className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <button
        onClick={openModal}
        className={`px-4 py-2 bg-refinance-blue text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${className}`}
      >
        Hacer Donación
      </button>

      <DonationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        campaignId={campaignId}
      />
    </>
  );
};

export default DonateButton; 