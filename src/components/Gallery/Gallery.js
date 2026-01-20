"use client"

import { useState, useEffect } from 'react';
import botilja from "../../../public/assets/galerija/botilja.jpeg"
import dj from "../../../public/assets/galerija/dj.jpg"
import house5 from "../../../public/assets/galerija/house5.jpg"
import sanker from "../../../public/assets/galerija/sanker.jpg"
import sank from "../../../public/assets/galerija/sank.jpg"
import zenzinjaigra from "../../../public/assets/galerija/zenzinjaigra.jpeg"
import randomdjevojke from "../../../public/assets/galerija/randomdjevojke.jpg"
import aoki from "../../../public/assets/galerija/aoki.webp"
import house5logo from "../../../public/assets/hero/house5.png"
import zuraja from "../../../public/assets/galerija/zuraja.webp"
import ljudi from "../../../public/assets/galerija/ljudi.webp"
import vatra from "../../../public/assets/galerija/vatra.webp"
import igracneki from "../../../public/assets/galerija/igracneki.webp"
import separe from "../../../public/assets/galerija/separe.webp"
import nekidj from "../../../public/assets/galerija/nekidj.webp"
import Image from "next/image"
import Carousel from "./Carousel"

const Gallery = () => {
    // Group your images into categories for each box
    const imageGroups = {
        box1: [botilja, nekidj],
        box2: [dj, separe],
        box3: [house5, igracneki],
        box4: [sanker, vatra],
        box5: [randomdjevojke, ljudi],
        box6: [zenzinjaigra, aoki],
        box7: [sank, zuraja]
    };

    // Create state for current image indexes
    const [currentIndexes, setCurrentIndexes] = useState({
        box1: 0,
        box2: 0,
        box3: 0,
        box4: 1,
        box5: 1,
        box6: 1,
        box7: 1
    });

    // Setup interval for image rotation
    useEffect(() => {
        const intervalIds = {};

        // Create separate intervals for each box with different timings
        Object.keys(imageGroups).forEach((box, i) => {
            intervalIds[box] = setInterval(() => {
                setCurrentIndexes(prev => ({
                    ...prev,
                    [box]: (prev[box] + 1) % imageGroups[box].length
                }));
            }, 5000 + (i * 700)); // Stagger the timings
        });

        // Clean up all intervals
        return () => {
            Object.values(intervalIds).forEach(id => clearInterval(id));
        };
    }, []);

    // For mobile carousel
    const allImages = [
        botilja,
        dj,
        house5,
        sanker,
        randomdjevojke,
        zenzinjaigra,
        sank,
        aoki,
        zuraja,
        ljudi,
        vatra,
        igracneki,
        separe,
        nekidj
    ];

    return (
        <div className="max-w-[1200px] md:pt-[104px] mx-8 lg:mx-auto pb-[64px] xl:pb-[128px]" id="gallery">
            <div className="flex flex-col items-center justify-center gap-[23.91px]">
                <Image src={house5logo} alt="house5" className="max-w-[200px] md:max-w-[252px] mt-[40px]"></Image>
                <h3 className="uppercase"><span>memories</span> are made <span>here</span></h3>
            </div>

            {/* Mobile Carousel */}
            <div className="lg:hidden mt-8">
                <Carousel images={allImages}/>
            </div>

            {/* Desktop Gallery Layout with Auto-Rotating Images */}
            <div className="hidden lg:flex lg:flex-col lg:mx-10 xl:mx-0 space-y-6 mt-[56px]">
                <div className="flex flex-row space-x-6">
                    <div className="w-full max-h-[300px] max-w-[324px] h-[300px] relative">
                        {imageGroups.box1.map((img, index) => (
                            <div
                                key={`box1-${index}`}
                                className={`absolute inset-0 transition-opacity duration-1000 ${
                                    currentIndexes.box1 === index ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <Image src={img} alt="" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                    <div className="w-full max-h-[300px] h-[300px] relative flex-grow">
                        {imageGroups.box2.map((img, index) => (
                            <div
                                key={`box2-${index}`}
                                className={`absolute inset-0 transition-opacity duration-1000 ${
                                    currentIndexes.box2 === index ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <Image src={img} alt="" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-row space-x-6">
                    <div className="flex flex-col space-y-6">
                        <div className="flex flex-row space-x-6">
                            <div className="h-[300px] w-[324px] relative">
                                {imageGroups.box3.map((img, index) => (
                                    <div
                                        key={`box3-${index}`}
                                        className={`absolute inset-0 transition-opacity duration-1000 ${
                                            currentIndexes.box3 === index ? 'opacity-100' : 'opacity-0'
                                        }`}
                                    >
                                        <Image src={img} alt="" fill className="object-cover" />
                                    </div>
                                ))}
                            </div>
                            <div className="h-[300px] w-[324px] relative">
                                {imageGroups.box4.map((img, index) => (
                                    <div
                                        key={`box4-${index}`}
                                        className={`absolute inset-0 transition-opacity duration-1000 ${
                                            currentIndexes.box4 === index ? 'opacity-100' : 'opacity-0'
                                        }`}
                                    >
                                        <Image src={img} alt="" fill className="object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-full h-[430px] min-w-[324px] relative">
                            {imageGroups.box5.map((img, index) => (
                                <div
                                    key={`box5-${index}`}
                                    className={`absolute inset-0 transition-opacity duration-1000 ${
                                        currentIndexes.box5 === index ? 'opacity-100' : 'opacity-0'
                                    }`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="w-full h-[753px] max-w-[500px] relative">
                        {imageGroups.box6.map((img, index) => (
                            <div
                                key={`box6-${index}`}
                                className={`absolute inset-0 transition-opacity duration-1000 ${
                                    currentIndexes.box6 === index ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <Image src={img} alt="" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full h-[362px] relative">
                    {imageGroups.box7.map((img, index) => (
                        <div
                            key={`box7-${index}`}
                            className={`absolute inset-0 transition-opacity duration-1000 ${
                                currentIndexes.box7 === index ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <Image src={img} alt="" fill className="object-cover object-top" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Gallery;