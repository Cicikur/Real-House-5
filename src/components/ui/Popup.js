// components/ui/Popup.js
"use client"

import { useEffect, useRef } from 'react';

const Popup = ({ isOpen, onClose, children }) => {
    const popupRef = useRef(null);

    const handleClickOutside = (event) => {
        if (popupRef.current && !popupRef.current.contains(event.target)) {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            // Prevent scrolling when modal is open
            document.body.style.overflow = 'hidden';
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
            // Restore scrolling when modal is closed
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-5 md:p-0">
            <div ref={popupRef} className="relative rounded-lg shadow-lg md:mt-0 mt-16 max-w-full max-h-[90vh] overflow-auto">
                <button
                    onClick={onClose}
                    className="absolute top-1 right-5 text-stone-300 hover:text-stone-500 text-5xl z-10"
                    aria-label="Close"
                >
                    &times;
                </button>
                <div>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Popup;