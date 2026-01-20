"use client"

import { useState } from 'react';
import PartyModal from './PartyModal';
import SuccessPopup from '../ui/SuccessPopup';

const Party = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successType, setSuccessType] = useState('');

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSubmitSuccess = (type) => {
        setSuccessType(type);
        setShowSuccess(true);
    };

    const handleCloseSuccess = () => {
        setShowSuccess(false);
    };

    return (
        <>
            <div
                id="party"
                style={{
                    background: `linear-gradient(270deg, rgba(14, 14, 14, 0.00) 0%, #0E0E0E 80%), url('/assets/hero/party.jpg') 50% / cover no-repeat, rgba(255, 255, 255, 0.20)`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
                className=""
            >
                <div className="flex flex-col items-center justify-center py-[40px] md:py-[80px] lg:py-[120px] px-5 gap-[36px] xl:gap-[72px]">
                    <div className="parti"><h2 className="">celebrating <span>birthday?</span><br/>
                        it&#39;s on the <span>house</span></h2></div>
                    <div className="shots">
                        <h3 className="max-w-[800px]">Celebrate your <span>birthday</span> in style with exclusive <span>VIP access</span> for you
                            and your friends, plus a <span>vodka bottle</span> — completely on the <span>house</span>!</h3>
                    </div>
                    <button
                        onClick={handleOpenModal}
                        className="border-2 border-[#AFFC41] text-[#AFFC41] p-2 px-9 font-[900] tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"
                    >
                        RESERVE NOW
                    </button>
                </div>
            </div>

            {isModalOpen && (
                <PartyModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    onSubmit={handleSubmitSuccess}
                />
            )}

            {showSuccess && (
                <SuccessPopup
                    formType={successType}
                    onClose={handleCloseSuccess}
                />
            )}
        </>
    );
}

export default Party;