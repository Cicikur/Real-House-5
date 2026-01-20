
"use client"

import logo from '../../../public/assets/navbar/h5logo.svg';
import Image from "next/image"
import Link from "next/link";
import Socials from "@/components/navbar/Socials";
import BurgerMenu from "@/components/navbar/BurgerMenu";
import { useState, useEffect } from 'react';
import "./navbar.css";

const NavigationBar = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1081);
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {

            const offset = 80;
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
                top: sectionTop,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav>
            <div className="navbar">
                <Link href="/"><Image src={logo} alt="logo"/></Link>

                {!isMobile && (
                    <div className="nav">
                    <a
                        onClick={() => scrollToSection('private-events')}
                        className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                        >
                        PRIVATE EVENTS
                    </a>
                    <a
                    onClick={() => scrollToSection('about')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    ABOUT US
                    </a>
                    <a
                    onClick={() => scrollToSection('events')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    EVENTS
                    </a>
                    <a
                    onClick={() => scrollToSection('vip')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    VIP
                    </a>
                    <a
                    onClick={() => scrollToSection('gallery')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    GALLERY
                    </a>
                    <a
                    onClick={() => scrollToSection('footer')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    FAQ
                    </a>
                    <a
                    onClick={() => scrollToSection('footer')}
                    className="transition-all duration-300 hover:text-[#AFFC41] hover:scale-110 inline-block cursor-pointer"
                    >
                    CONTACT
                    </a>
                    </div>
                    )}

                {isMobile && <BurgerMenu scrollToSection={scrollToSection} />}
            </div>
            <div className="hidden lg:block">
                <Socials></Socials>
            </div>
        </nav>
    )
}

export default NavigationBar;