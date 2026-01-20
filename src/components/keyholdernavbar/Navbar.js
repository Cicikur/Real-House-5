"use client"

import logo from '../../../public/assets/navbar/h5logo.svg';
import Image from "next/image"
import Link from "next/link";
import Socials from "@/components/navbar/Socials";
import BurgerMenu from "@/components/navbar/BurgerMenu";
import {useState, useEffect} from 'react';
import "../navbar/navbar.css";
import back from "../../../public/assets/navbar/back.svg";

const Navbar = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1081);
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <nav>
            <div className="navbar">
                <div>
                    <Link href="/" className="flex flex-row items-center gap-[16px]"><Image src={back} alt="back"
                                                                                            className=" animate-pulse "></Image>
                        <h6 className="text-[16px] text-[#c3c3c3] font-extrabold tracking-[3.20px] hidden md:block ">BACK</h6></Link>
                </div>
                <Link href="/" className=" ml-16 md:mx-auto"><Image src={logo} alt="logo"/></Link>

                {isMobile && <BurgerMenu/>}
            </div>
            <div className="hidden lg:block">
                <Socials></Socials>
            </div>
        </nav>
    )
}

export default Navbar;