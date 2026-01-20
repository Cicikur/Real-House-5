// components/vip/VipModal.js
"use client"

import { useState } from 'react';
import Image from 'next/image';
import Popup from "../ui/Popup";

const VipModal = ({ isOpen, onClose, onSubmit }) => {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        guests: '',
        message: '',
        formType: 'VIP Reservation'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Import EmailJS on the client side
            const emailjs = await import('@emailjs/browser');

            // Send the email directly
            const response = await emailjs.send(
                "service_astzx2r",
                "template_5kqtr7m",
                form,
                "cAlQaKQsTk7uY5ZBj"
            );

            console.log("SUCCESS!", response.status, response.text);
            setLoading(false);
            onClose();
            onSubmit('VIP Reservation');
        } catch (err) {
            console.error("FAILED...", err);
            setLoading(false);
            setError("Failed to send your VIP inquiry. Please try again or contact us directly.");
        }
    };

    return (
        <Popup isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col md:flex-row items-center md:items-end border-[3px] border-[#AFFC41] bg-[#0E0E0E]">
                <div className="hidden md:block">
                    <img
                        src="/assets/hero/vipsmain.png"
                        alt="VIP Experience"
                        className="lg:min-w-[420px] md:w-[350px] md:h-[620px] lg:h-[640px] object-cover "
                    />
                </div>
                <div className="font-extrabold tracking-widest p-5 md:max-w-[420px] mt-10 md:mt-0">
                    <div>
                        <h6 className="text-[#AFFC41] md:text-2xl">[VIP EXPERIENCE]</h6>
                        <p className="text-white font-normal text-sm md:text-lg my-4">
                            Elevate your night with our exclusive VIP experience. Premium service, luxury seating, and a private bar - all designed to make your evening at House 5 truly unforgettable.
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-900/50 text-white p-3 mb-4 border border-red-500">
                            {error}
                        </div>
                    )}

                    <form id="vip-form" className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                required
                                placeholder="FIRST & LAST NAME"
                                value={form.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                required
                                placeholder="EMAIL"
                                value={form.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                id="phone"
                                name="phone"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                required
                                placeholder="PHONE NUMBER"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                placeholder="SPECIAL REQUESTS (OPTIONAL)"
                                value={form.message}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <button
                                type="submit"
                                className={`w-full border-2 border-[#AFFC41] text-[#AFFC41] p-2 font-extrabold tracking-widest transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                disabled={loading}
                            >
                                {loading ? 'SENDING...' : 'RESERVE VIP'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Popup>
    );
}

export default VipModal;