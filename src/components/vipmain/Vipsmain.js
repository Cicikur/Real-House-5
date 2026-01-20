// components/vip/Vipsmain.js
"use client"

import { useState } from 'react';
import Image from "next/image";
import casa from "../../../public/assets/vips/casa.png";
import covjek from "../../../public/assets/vips/covjek.png";
import kapija from "../../../public/assets/vips/kapija.png";
import karta from "../../../public/assets/vips/karta.png";
import stolica from "../../../public/assets/vips/stolica.png";
import vrata from "../../../public/assets/vips/vrata.png";
import VipModal from "./VipModal";
import SuccessPopup from "../ui/SuccessPopup";

const Vipsmain = () => {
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
            <div style={{
                backgroundImage: `url('/assets/hero/vipsmain.png')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }} className="flex flex-col items-center justify-center ">

                <div
                    className="deskription max-w-[1200px] w-full flex flex-col items-center justify-center mt-[32px] md:mt-[48px] lg:mt-[64px] px-5 md:px-6 lg:px-0">

                    <h6 className="text-zinc-100 text-4xl md:text-6xl lg:text-6xl font-normal uppercase tracking-[6px] md:tracking-[8px] lg:tracking-[12.80px] mt-[16px] md:mt-[20px] lg:mt-[24px] mb-[12px] md:mb-[18px] lg:mb-[24px] text-center">
                        <span className="text-[#AFFC41] font-bold uppercase italic">VIP EXPERIENCE</span></h6>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl text-center mb-[34px] md:mb-[48px] lg:mb-[64px]">with <span
                        className="text-[#AFFC41]">no limits</span></h2>

                    <p className="max-w-[800px] text-sm md:text-base lg:text-lg  leading-relaxed md:leading-relaxed lg:leading-relaxed ">
                        For those seeking <span className="italic text-[#AFFC41]">exclusivity</span> and a <span
                        className="italic text-[#AFFC41]">VIP nightlife experience</span> like no other, the VIP section at
                        House
                        5 is your key to electrifying nightlife. Tucked away on the top floor, away from the crowd, this
                        <span className="italic text-[#AFFC41]"> private sanctuary</span> offers the perfect fusion of <span
                        className="italic text-[#AFFC41]">luxury</span>, <span
                        className="italic text-[#AFFC41]">privacy</span>, and <span
                        className="italic text-[#AFFC41]">exclusivity</span>. With panoramic
                        views of the DJ booth, <span className="italic text-[#AFFC41]">personalized service</span>, and an
                        intimate atmosphere, you can sip, celebrate, and
                        immerse yourself in the <span className="italic text-[#AFFC41]">ultimate VIP experience</span> like
                        never before.
                    </p>
                    <button
                        onClick={handleOpenModal}
                        className="border-2 border-[#AFFC41] mt-[42px] md:mt-[64px] text-[#AFFC41] p-2 px-9 font-[900] tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"
                    >
                        GET A QUOTE TODAY
                    </button>
                </div>

                <div className="max-w-[800px] mx-auto px-5 md:px-6 lg:px-0 mt-[64px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
                        {/* First row */}
                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={kapija} alt="exclusive area" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">EXCLUSIVE
                                AREA
                            </h6>
                            <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px]">
                                From your <span className="text-[#AFFC41] italic">exclusive VIP section</span>, watch the
                                energy of the club unfold below you while you enjoy the <span
                                className="text-[#AFFC41] italic">best views</span> and <span
                                className="text-[#AFFC41] italic">premium comfort</span>.
                            </p>
                        </div>

                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={stolica} alt="luxury lounge" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">LUXURY
                                LOUNGE
                            </h6>
                            <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px]">
                                Indulge in sumptuous, <span
                                className="text-[#AFFC41] italic">high-end seating</span> designed for <span
                                className="text-[#AFFC41] italic">ultimate comfort</span> and <span
                                className="text-[#AFFC41] italic">style</span> ensuring an elevated nightlife experience.
                            </p>
                        </div>

                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={casa} alt="private bar" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">PRIVATE <br/> BAR
                            </h6>
                            <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px]">
                                Enjoy instant access to <span
                                className="text-[#AFFC41] italic">premium cocktails</span> and <span
                                className="text-[#AFFC41] italic">top-shelf spirits</span> at your very own bar, reserved
                                exclusively for VIP guests.
                            </p>
                        </div>

                        {/* Second row */}
                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={covjek} alt="personalized service" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">PERSONALIZED
                                SERVICE
                            </h6>
                            <p className="text-[#F2F2F2]  font-['Archivo'] text-base leading-[28px]">
                                Be treated like <span className="text-[#AFFC41] italic">royalty</span> with dedicated <span
                                className="text-[#AFFC41] italic">bottle service</span> and <span
                                className="text-[#AFFC41] italic">personalized attention</span>, ensuring your glass is
                                never empty.
                            </p>
                        </div>

                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={karta} alt="exclusive privileges" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">EXCLUSIVE
                                PRIVILEGES
                            </h6>
                            <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px]">
                                Privilege comes with status - unlock access to <span className="text-[#AFFC41] italic">premium experiences</span> and <span
                                className="text-[#AFFC41] italic">hidden perks</span> designed for those who demand the
                                best.
                            </p>
                        </div>

                        <div className="flex flex-col items-center text-center h-full">
                            <div className="w-[80px] h-[80px] flex items-center justify-center mb-6">
                                <Image src={vrata} alt="private room" width={80} height={80}/>
                            </div>
                            <h6 className="text-2xl text-[#F2F2F2] font-bold italic tracking-[4.8px] uppercase mb-4">PRIVATE
                                ROOM
                            </h6>
                            <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px]">
                                Escape the crowd and step into your own <span className="text-[#AFFC41] italic">private VIP room</span> -
                                a secluded space designed for those who demand privacy.
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-[#F2F2F2] font-['Archivo'] text-base leading-[28px] mt-[42px] mb-[24px] md:mt-[64px]">
                            Indulge in the <span className="text-[#AFFC41] italic">prestige of VIP</span>, where every moment is curated for those who demand the best.
                            Whether it&#39;s a <span className="text-[#AFFC41] italic">special celebration, an unforgettable night with friends, or simply the luxury
                            you deserve</span>, your VIP experience awaits.
                        </p>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <VipModal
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
    )
}

export default Vipsmain;