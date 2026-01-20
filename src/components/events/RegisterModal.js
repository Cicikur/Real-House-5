// components/events/RegisterModal.js
"use client"

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Popup from "../ui/Popup";

const RegisterModal = ({ event, isOpen, onClose, onSubmit }) => {
    const initialFormState = {
        name: '',
        email: '',
        phone: '',
        guests: '',
        message: '',
        formType: 'Table Reservation',
        eventName: event?.name || '',
        eventDate: event?.date || '',
        eventDj: event?.dj || ''
    };

    const [form, setForm] = useState(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (event) {
            setForm(prevForm => ({
                ...prevForm,
                eventName: event.name || '',
                eventDate: event.date || '',
                eventDj: event.dj || ''
            }));
        }
    }, [event]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prevForm => ({
            ...prevForm,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Alternative direct EmailJS approach without API route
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
            onSubmit('Table Reservation', event);
        } catch (err) {
            console.error("FAILED...", err);
            setLoading(false);
            setError("Failed to send your reservation. Please try again or contact us directly.");
        }
    };

    return (
        <Popup isOpen={isOpen} onClose={onClose}>
            <div className=" flex flex-col md:flex-row items-end bg-[#0E0E0E]">
                {event && (event.img || event.imgLarge) ? (
                    <div className="relative hidden md:block w-full md:w-auto">
                        <img
                            src={event.img}
                            alt={event.name}
                            className="lg:min-w-[420px] md:w-[350px] md:h-[620px] lg:h-[640px] hidden md:block object-cover"
                        />
                        <div className="absolute bottom-4 text-[#C3C3C3] p-4 rounded flex flex-col justify-between md:justify-end h-full">
                            <div className="mt-5">
                                <h5 className="md:text-2xl font-medium text-white uppercase">{event.date}</h5>
                                <h6 className="text-4xl font-bold text-[#AFFC41] uppercase">{event.name}</h6>
                                <p className="md:text-2xl font-medium text-white max-w-72 uppercase">{event.dj}</p>
                            </div>
                        </div>
                    </div>
                ) : null}
                <div className="font-extrabold flex flex-col justify-between tracking-widest p-5 md:max-w-[420px] md:h-[620px] md:order-2 w-full">
                    <div className="text-[#C3C3C3] mt-7 mb-5 md:mb-0 space-y-3">
                        <h1 className="md:text-2xl">TABLE RESERVATION</h1>
                        <p className="uppercase text-sm">*RESERVATIONS VALID UNTIL 00:00</p>
                    </div>

                    {error && (
                        <div className="bg-red-900/50 text-white p-3 mb-4 border border-red-500">
                            {error}
                        </div>
                    )}

                    <form id="register-form" className="space-y-4" onSubmit={handleSubmit}>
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
                            <input
                                type="text"
                                id="guests"
                                name="guests"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                required
                                placeholder="NUMBER OF GUESTS"
                                value={form.guests}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                className="mt-1 block w-full p-2 border bg-[#0E0E0E] text-white border-neutral-700 placeholder-neutral-700 focus:outline-none focus:border-[#AFFC41]"
                                placeholder="MESSAGE (OPTIONAL)"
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
                                {loading ? 'SENDING...' : 'RESERVE'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Popup>
    );
}

export default RegisterModal;