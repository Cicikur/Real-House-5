import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import facebook from "../../../public/assets/navbar/facebook.svg"
import x from "../../../public/assets/navbar/x.svg"
import instagram from "../../../public/assets/navbar/insta.svg"

const Socials = () => {
    return (
        <div className="socials fixed bg-[#0E0E0E] p-[16px] top-[18px] right-[32px] flex flex-col gap-[32px]">
            <Link
                href="https://www.instagram.com/house5_tivat/"
                target="_blank"
                className="relative group"
            >
                <div className="transition-transform duration-300 group-hover:scale-110">

                    <div className="transition-opacity duration-300 group-hover:opacity-0">
                        <Image src={instagram} alt="instagram" />
                    </div>


                    <div className="absolute top-0 left-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                        <Image
                            src={instagram}
                            alt="instagram"
                            style={{
                                filter: "brightness(0) saturate(100%) invert(84%) sepia(32%) saturate(1033%) hue-rotate(41deg) brightness(103%) contrast(103%)"
                            }}
                        />
                    </div>
                </div>
            </Link>

            <Link
                href="https://www.facebook.com/house5tivat/"
                target="_blank"
                className="relative group"
            >
                <div className="transition-transform duration-300 group-hover:scale-110">

                    <div className="transition-opacity duration-300 group-hover:opacity-0">
                        <Image src={facebook} alt="facebook" />
                    </div>


                    <div className="absolute top-0 left-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                        <Image
                            src={facebook}
                            alt="facebook"
                            style={{
                                filter: "brightness(0) saturate(100%) invert(84%) sepia(32%) saturate(1033%) hue-rotate(41deg) brightness(103%) contrast(103%)"
                            }}
                        />
                    </div>
                </div>
            </Link>

            <Link
                href="https://www.facebook.com/house5tivat/"
                target="_blank"
                className="relative group"
            >
                <div className="transition-transform duration-300 group-hover:scale-110">

                    <div className="transition-opacity duration-300 group-hover:opacity-0">
                        <Image src={x} alt="x" />
                    </div>


                    <div className="absolute top-0 left-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
                        <Image
                            src={x}
                            alt="x"
                            style={{
                                filter: "brightness(0) saturate(100%) invert(84%) sepia(32%) saturate(1033%) hue-rotate(41deg) brightness(103%) contrast(103%)"
                            }}
                        />
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default Socials