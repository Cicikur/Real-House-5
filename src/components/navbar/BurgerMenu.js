// components/navbar/BurgerMenu.js
import { bubble as Menu } from 'react-burger-menu';
import { useState, useEffect } from 'react';
import './burgermenu.css';
import Image from "next/image";
import burgir from "../../../public/assets/navbar/burgir.svg"
import zatvori from "../../../public/assets/navbar/zatvori.svg"
import Link from "next/link";
import logo from "../../../public/assets/navbar/h5logo.svg"
import instagram from "../../../public/assets/navbar/insta.svg";
import facebook from "../../../public/assets/navbar/facebook.svg";
import x from "../../../public/assets/navbar/x.svg";

const BurgerMenu = ({ scrollToSection }) => {
    const [isClient, setIsClient] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handleLinkClick = (sectionId) => {
        setMenuOpen(false);

        // Small delay to ensure menu closes before scrolling
        setTimeout(() => {
            scrollToSection(sectionId);
        }, 300);
    };

    const handleStateChange = (state) => {
        setMenuOpen(state.isOpen);
    };

    return (
        <>
            {isClient && (
                <Menu
                    customBurgerIcon={<Image src={burgir} alt="burgir"/>}
                    customCrossIcon={<Image src={zatvori} alt="zatvori"/>}
                    right
                    width={'100%'}
                    isOpen={menuOpen}
                    onStateChange={handleStateChange}
                    burgerButtonClassName={"my-class"}>
                    <div className="w-full flex flex-col h-full bg-[#0E0E0E]">

                        <Image src={logo} alt="House 5 Logo" className="absolute top-[20px] left-[32px]"/>


                        <div className="flex-1 flex items-center justify-center w-full">
                            <div className="flex flex-col space-y-10 items-center justify-center w-full mt-10">
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('private-events')}>PRIVATE EVENTS</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('about')}>ABOUT US</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('events')}>EVENTS</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('vip')}>VIP</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('gallery')}>GALLERY</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('footer')}>FAQ</a>
                                <a className="text-stone-300 text-xl font-bold tracking-[4px] hover:text-white cursor-pointer" onClick={() => handleLinkClick('footer')}>CONTACT</a>
                            </div>
                        </div>


                        <div className="flex justify-center items-center w-full mb-10 space-x-10">
                            <Link href="https://www.instagram.com/house5_tivat/" target="_blank" onClick={() => setMenuOpen(false)}>
                                <Image src={instagram} alt="instagram" />
                            </Link>
                            <Link href="https://www.facebook.com/house5tivat/" target="_blank" onClick={() => setMenuOpen(false)}>
                                <Image src={facebook} alt="facebook"/>
                            </Link>
                            <Link href="https://www.facebook.com/house5tivat/" target="_blank" onClick={() => setMenuOpen(false)}>
                                <Image src={x} alt="x"/>
                            </Link>
                        </div>
                    </div>
                </Menu>
            )}
        </>
    );
};

export default BurgerMenu;