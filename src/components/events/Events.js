"use client"

import { useState, useEffect } from 'react';
import Image from 'next/image';
import RegisterModal from './RegisterModal';
import SuccessPopup from '../ui/SuccessPopup';
import sanityClient from '../../components/ui/sanity';
import vector from "../../../public/assets/hero/Vector.png"

const Events = () => {
    const [eventData, setEventData] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [successInfo, setSuccessInfo] = useState({ type: '', event: null });

    useEffect(() => {
        sanityClient
            .fetch(
                `*[_type == "event" && eventType == "regular"] | {
                    _id,
                    date,
                    name,
                    dj,
                    "img": image.asset->url,
                    "imgLarge": imageLarge.asset->url,
                    isPlaceholder,
                    position
                } | order(coalesce(position, 1000) asc)`
            )
            .then((data) => {
                setEventData(data);
            })
            .catch(console.error);
    }, []);

    const handleOpenPopup = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const handleClosePopup = () => {
        setIsModalOpen(false);
    };

    const handleSubmitSuccess = (type, event) => {
        setSuccessInfo({ type, event });
        setShowSuccess(true);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return { month: 'JULY', day: '01', weekday: 'WED' };

        const months = {
            'january': 'JAN', 'february': 'FEB', 'march': 'MAR', 'april': 'APR',
            'may': 'MAY', 'june': 'JUN', 'july': 'JUL', 'august': 'AUG',
            'september': 'SEP', 'october': 'OCT', 'november': 'NOV', 'december': 'DEC'
        };

        try {
            const parts = dateStr.trim().split(' ');
            if (parts.length >= 2) {
                const monthStr = parts[0].toLowerCase();
                const dayStr = parts[1];
                const dayNum = parseInt(dayStr.replace(/\D/g, ''));

                if (months[monthStr] && !isNaN(dayNum)) {
                    const currentYear = new Date().getFullYear();
                    const date = new Date(`${parts[0]} ${dayNum}, ${parts[2] || currentYear}`);
                    const weekday = !isNaN(date.getTime())
                        ? date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
                        : 'FRI';

                    return {
                        month: months[monthStr] || 'AUG',
                        day: dayNum.toString().padStart(2, '0'),
                        weekday: weekday
                    };
                }
            }

            const date = new Date(dateStr);
            if (!isNaN(date.getTime())) {
                const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
                const day = date.getDate().toString().padStart(2, '0');
                const weekday = date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
                return { month, day, weekday };
            }
        } catch (e) {
            console.error('Date parsing error:', e);
        }

        return { month: 'JULY', day: '01', weekday: 'WED' };
    };

    return (
        <>
            <div className="eventi" id="events">
                <div className="flex flex-row items-center md:gap-[20.65px] px-5 md:px-0">
                    <Image src={vector} alt="vector" className="slika"></Image>
                    <div className="max-h-[52px] pravievent"><h2 className="">UPCOMING <span>EVENTS</span></h2></div>
                    <div className="flex flex-row gap-[9.3px]">
                        <Image src={vector} alt="vector" className="slika"></Image>
                        <Image src={vector} alt="vector" className="slika hidden lg:block"></Image>
                    </div>
                </div>
                <div className="mt-[40.59px] eventinjo">
                    <h3>HAVE <span>THE NIGHT</span> OF YOUR <span>LIFE</span></h3>
                </div>
                <div className="mt-[32.41px] max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] px-5 lg:px-0">
                    {eventData.map((event, index) => {
                        const dateInfo = formatDate(event.date);
                        return (
                            <div
                                key={event._id}
                                className="relative bg-black border border-[#333] overflow-hidden group cursor-pointer"
                                style={{ background: '#0a0a0a' }}
                            >
                                <div className="relative h-[300px] overflow-hidden">
                                    {event.img && (
                                        <img
                                            src={event.img}
                                            alt={event.isPlaceholder ? "To Be Announced" : event.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                    )}
                                    {!event.img && (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800"></div>
                                    )}
                                </div>

                                {!event.isPlaceholder && (
                                    <div className="p-6 bg-black">
                                        <div className="flex items-start justify-between">
                                            <div className="flex gap-4">
                                                <div className="text-center">
                                                    <div className="text-gray-400 text-base font-medium uppercase mb-1">{dateInfo.month}</div>
                                                    <div className="text-[#AFFC41] font-black text-3xl leading-none">
                                                        {dateInfo.day}
                                                    </div>
                                                    <div className="text-gray-400 text-base font-medium uppercase mt-1">{dateInfo.weekday}</div>
                                                </div>
                                                <div className="bg-[#C3C3C3] w-[1px]"></div>
                                                <div className="flex flex-col justify-center">
                                                    <h4 className="text-[#AFFC41] font-black text-2xl uppercase leading-tight">
                                                        {event.name}
                                                    </h4>
                                                    <p className="text-gray-200 italic text-base font-light mt-1">
                                                        {event.dj}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => handleOpenPopup(event)}
                                                className="min-h-12 min-w-9 text-[#AFFC41] font-black border-2 border-[#AFFC41] uppercase hover:bg-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 self-center flex flex-col items-center justify-center leading-none tracking-wider"
                                            >
                                                <span>RE</span>
                                                <span>SV</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {isModalOpen && (
                <RegisterModal
                    event={selectedEvent}
                    isOpen={isModalOpen}
                    onClose={handleClosePopup}
                    onSubmit={handleSubmitSuccess}
                />
            )}

            {showSuccess && (
                <SuccessPopup
                    formType={successInfo.type}
                    onClose={() => setShowSuccess(false)}
                />
            )}

            <style>{`
                .eventi {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                }
            `}</style>
        </>
    );
}

export default Events;