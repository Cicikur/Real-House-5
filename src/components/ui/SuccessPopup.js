// components/ui/SuccessPopup.js
"use client"

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const SuccessPopup = ({ formType = 'Submission', onClose }) => {
    const router = useRouter();

    useEffect(() => {
        // Function to load Google Analytics
        const loadGA = () => {
            const script = document.createElement('script');
            script.src = `https://www.googletagmanager.com/gtag/js?id=AW-16604176462`;
            script.async = true;
            document.head.appendChild(script);

            script.onload = () => {
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'AW-16604176462');

                // Send the conversion event
                gtag('event', 'conversion', {'send_to': 'AW-16604176462/xR7uCJua4tEZEM7Avu09'});
            };
        };

        // Load GA if it's not already loaded
        if (typeof window !== 'undefined' && !window.ga && !window.gtag) {
            loadGA();
        } else if (typeof window !== 'undefined' && window.gtag) {
            // If gtag is already available, just send the event
            window.gtag('event', 'conversion', {'send_to': 'AW-16604176462/xR7uCJua4tEZEM7Avu09'});
        }

        // Cleanup function
        return () => {
            if (typeof window !== 'undefined') {
                const script = document.querySelector('script[src^="https://www.googletagmanager.com/gtag/js"]');
                if (script) {
                    document.head.removeChild(script);
                }
            }
        };
    }, []);

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            router.push('/');
        }
    };

    const getSuccessMessage = () => {
        switch (formType) {
            case 'Contact':
                return "Thank you for contacting us. We'll get back to you soon!";
            case 'Private Event':
                return "Thank you for your private event inquiry. We'll be in touch shortly to discuss the details!";
            case 'Reservation':
            case 'Table Reservation':
                return "Somebody will contact you soon. We look forward to seeing you at the event!";
            default:
                return "Your submission was successful. Thank you!";
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex px-5 md:mx-0 items-center justify-center bg-black bg-opacity-70">
            <div className="bg-[#0E0E0E] text-white p-6 rounded-lg max-w-md w-full border-[3px] border-[#AFFC41]">
                <h6 className="text-2xl font-bold mb-4 text-[#AFFC41]">{formType} Successful!</h6>
                <p className="mb-4">{getSuccessMessage()}</p>
                <button
                    onClick={handleClose}
                    className="w-full border-2 border-[#AFFC41] text-[#AFFC41] p-2 font-extrabold tracking-widest transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"
                >
                    CLOSE
                </button>
            </div>
        </div>
    );
}

export default SuccessPopup;