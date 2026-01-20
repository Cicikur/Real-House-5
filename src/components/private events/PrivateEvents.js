// components/private events/PrivateEvents.js
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrivateEventModal from './PrivateEventModal';
import SuccessPopup from '../ui/SuccessPopup';

const PrivateEvents = ({ showModalByDefault = false }) => {
    const [isModalOpen, setIsModalOpen] = useState(showModalByDefault);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successType, setSuccessType] = useState('');
    const router = useRouter();

    useEffect(() => {
        // Initialize modal state from prop
        setIsModalOpen(showModalByDefault);
    }, [showModalByDefault]);

    const handleOpenModal = () => {
        // Navigate to the private-event URL
        router.push('/private-event', { scroll: false });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        // If we're on the private-event page, go back to home
        if (window.location.pathname === '/private-event') {
            router.push('/', { scroll: false });
        }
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
                id="private-events"
                style={{
                    background: `linear-gradient(270deg, rgba(14, 14, 14, 0.00) 0%, #0E0E0E 80%), url('/assets/hero/flamingo.webp') 50% / cover no-repeat, rgba(255, 255, 255, 0.20)`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="flex flex-col items-center justify-center py-[40px] md:py-[80px] lg:py-[159px] px-5 gap-[36px] xl:gap-[72px]">
                    <div className="parti"><h2 className="">private events in<span>tivat</span></h2></div>
                    <div className="shots">
                        <h3 className="max-w-[800px]">host your <span>next private party</span> in tivat&#39;s top nightlife
                            venue. with a modern design, great sound, and large space, <span>house 5</span> is perfect for
                            any occasion.
                        </h3>
                    </div>
                    <button
                        onClick={handleOpenModal}
                        className="border-2 border-[#AFFC41] text-[#AFFC41] p-2 px-9 font-[900] tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"
                    >
                        GET A QUOTE TODAY
                    </button>
                </div>
            </div>

            {isModalOpen && (
                <PrivateEventModal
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

export default PrivateEvents;