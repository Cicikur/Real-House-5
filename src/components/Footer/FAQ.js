"use client"

import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';

const FAQItem = ({number, title, content, isOpen, onClick}) => {
    return (
        <div className={`border border-zinc-800 ${isOpen ? 'bg-[#0E0E0E]' : ''}`}>
            <button
                className="w-full py-4 px-4 text-left flex items-center"
                onClick={onClick}
            >
                <div className="text-white font-light text-base">
                    <span className="mr-2">{number}.</span> {title}
                </div>
                <div className="ml-auto">
                    <svg
                        className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7"/>
                    </svg>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        transition={{duration: 0.2}}
                    >
                        <div className="px-4 pb-4 text-zinc-400 font-light text-sm leading-relaxed">
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const renderEmail = (email) => (
        <a href={`mailto:${email}`} className="text-[#AFFC41] font-bold hover:underline">
            {email}
        </a>
    );

    const renderPhone = (phone) => (
        <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-[#AFFC41] font-bold hover:underline">
            {phone}
        </a>
    );

    const Bold = ({ children }) => <span className="font-bold text-[#AFFC41]">{children}</span>;

    const faqItems = [
        {
            title: "General Inquiries",
            content: (
                <>
                    House5 is located in the center of Tivat, with the exact <Bold>address</Bold> available in the footer of our website. The club is open to guests <Bold>aged 18 and over</Bold>, and a <Bold>valid ID</Bold> may be required upon entry. Our regular working hours are <Bold>Friday</Bold>, and <Bold>Saturday</Bold> from <Bold>11:00 PM</Bold> to <Bold>4:00 AM</Bold>. Any changes to our schedule will be announced on our social media channels. Parking is available nearby.
                </>
            )
        },
        {
            title: "Dress code",
            content: (
                <>
                    Our dress code is <Bold>Dress to Impress</Bold>! We encourage stylish, upscale attire. No flip-flops - we don&#39;t want your toes getting stepped on. <i>(Sports attire, athleisure and swimwear are not permitted.)</i>
                </>
            )
        },
        {
            title: "What type of music can I expect?",
            content: (
                <>
                    House5 is known for live music and electrifying DJ nights, featuring the best beats to keep you dancing all night. Check our <Bold>Events</Bold> page for updates on special guest DJs and themed nights.
                </>
            )
        },
        {
            title: "Booking & Reservation",
            content: (
                <>
                    Reservations can be made at any time, 24/7, through Instagram, email {renderEmail("reservations@house5.club")}, or by calling us at {renderPhone("+382 67 55 05 05")}.
                </>
            )
        },
        {
            title: "Payment Methods",
            content: (
                <>
                    We accept <Bold>cash, Visa, MasterCard</Bold> and <Bold>Apple Pay</Bold> for purchases inside the club. If needed, an ATM is located nearby.
                </>
            )
        },
        {
            title: "VIP",
            content: (
                <>
                    Our VIP section is available to all guests who wish to elevate their experience at House5. To book a VIP table, please contact us via email {renderEmail("reservations@house5.club")}, or by calling us at {renderPhone("+382 67 55 05 05")}.
                </>
            )
        },
        {
            title: "Prohibition",
            content: (
                <>
                    <Bold>Outside food, beverages, and alcohol are strictly prohibited. Illegal substances, weapons, and any other items that may compromise safety are prohibited.</Bold>
                </>
            )
        },
        {
            title: "Can I book a club for private events?",
            content: (
                <>
                    Yes, House5 can be booked for private events. For more information, please visit the <Bold>Private Events</Bold> page on our website.
                </>
            )
        },
        {
            title: "I'm a DJ / artist / performer. How do I get in touch?",
            content: (
                <>
                    We&#39;d love to hear from you! Please contact us via email {renderEmail("contact@house5.club")}
                </>
            )
        }
    ];

    return (
        <div className="bg-[#0E0E0E] text-white futer">
            <h4 className="text-2xl pb-[16px]  font-light tracking-wide">FAQ</h4>
            <div className="border-t border-zinc-800">
                {faqItems.map((item, index) => (
                    <FAQItem
                        key={index}
                        number={index + 1}
                        title={item.title}
                        content={item.content}
                        isOpen={openIndex === index}
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default FAQ;