import "./vip.css"
import key from "../../../public/assets/hero/key.svg"
import Image from "next/image"
import line from "../../../public/assets/hero/line.svg"
import line2 from "../../../public/assets/hero/line2.svg"
import cocktail from "../../../public/assets/hero/cocktail.svg"
import bartender from "../../../public/assets/hero/bartender.svg"
import doors from "../../../public/assets/hero/doors.svg"
import sofa from "../../../public/assets/hero/sofa.svg"
import zelenalinija from "../../../public/assets/hero/zelenalinija.svg"
import zelenalinija2 from "../../../public/assets/hero/zelenalinija2.svg"
import Link from "next/link"

const Vip = () => {
    return (
        <div className="vip flex flex-col items-center justify-center px-5 lg:px-0 mb-[64px] md:mb-[128px] ">
            {/*<div className="vipnaslov ">*/}
            {/*    <h2 className=""><span>UNLOCK</span> UNMATCHED <br/> PRIVILEGES</h2>*/}
            {/*    <h3 className="mt-[32.41px] md:mt-[64px]"><span>KEYHOLDERS</span> ENJOY EXCLUSIVE <span>BENEFITS</span>*/}
            {/*    </h3>*/}
            {/*</div>*/}
            {/*<div*/}
            {/*    className="md:mt-[48px] mt-[24px] flex flex-col md:flex-row items-center justify-center gap-[24px]  xl:gap-[56px] ">*/}
            {/*    <div className="vipnaslov flex flex-col md:flex-row items-center justify-center gap-[8px] ">*/}
            {/*        <Image src={key} alt="key"></Image> <p><span>No</span> Entrance Fee</p>*/}
            {/*    </div>*/}
            {/*    <div>*/}
            {/*        <Image src={line2} alt="key" className="md:hidden"></Image>*/}
            {/*        <Image src={line} alt="key" className="hidden md:block"></Image>*/}
            {/*    </div>*/}
            {/*    <div className="vipnaslov flex flex-col md:flex-row items-center justify-center gap-[8px]   ">*/}
            {/*        <Image src={key} alt="key"></Image> <p><span>30%</span> on all drinks</p>*/}
            {/*    </div>*/}
            {/*    <div>*/}
            {/*        <Image src={line2} alt="key" className="md:hidden"></Image>*/}
            {/*        <Image src={line} alt="key" className="hidden md:block"></Image>*/}
            {/*    </div>*/}
            {/*    <div className="vipnaslov flex flex-col md:flex-row items-center justify-center gap-[8px]   ">*/}
            {/*        <Image src={key} alt="key"></Image> <p><span>15% off</span> on all drinks for your guests</p>*/}
            {/*    </div>*/}
            {/*</div>*/}
            {/*<Link href="/keyholder" >*/}
            {/*    <button*/}
            {/*        className="border-2 border-white  mt-[57px]  text-white p-2 px-9 font-extrabold tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black" disabled={true}*/}
            {/*    >*/}
            {/*        MORE INFO COMING SOON...*/}
            {/*    </button>*/}
            {/*</Link>*/}

            {/*<div className="mt-[48px] vipnaslov text-center">*/}
            {/*    <p>It&#39;s <span>our way</span> of welcoming you <span>back home</span>, <br/>*/}
            {/*        every time you step through our doors <br/>*/}
            {/*        💚</p>*/}
            {/*</div>*/}

            <div className="mt-[64px]  flex flex-col items-center    ">
                <div className="xl:flex xl:flex-row gap-[56px] items-center">
                    <Image src={zelenalinija} alt="zelena linija" className="hidden xl:block"></Image>
                    <h2><span>VIP</span> EXPERIENCE</h2>
                    <Image src={zelenalinija} alt="zelena linija" className="hidden xl:block"></Image>
                </div>

                <div
                    className="mt-[32px] md:mt-[102px] md:flex-wrap lg:flex grid grid-cols-2 lg:flex-row justify-center gap-[20px] md:gap-[32px] items-center ">
                    <div
                        className="flex flex-col gap-[26px] items-center justify-center md:gap-[54px] xl:min-w-[292px]">
                        <Image src={cocktail} alt="cocktail"></Image>
                        <h3 className="">PRIVATE <br/> BAR</h3>
                    </div>
                    <div className="flex flex-col gap-[26px] items-center md:gap-[54px] xl:min-w-[292px]">
                        <Image src={bartender} alt="bartender"></Image>
                        <h3>PERSONALIZED <br/> SERVICE</h3>
                    </div>
                    <div className="flex flex-col gap-[26px] items-center md:gap-[54px] xl:min-w-[292px]">
                        <Image src={doors} alt="doors"></Image>
                        <h3>PRIVATE <br/> AREA</h3>
                    </div>
                    <div className="flex flex-col gap-[26px] items-center md:gap-[54px] xl:min-w-[292px]">
                        <Image src={sofa} alt="sofa"></Image>
                        <h3>PREMIUM <br/> SEATING</h3>
                    </div>

                </div>
                <div className="xl:flex xl:flex-row gap-[56px] justify-center items-baseline">
                    <Image src={zelenalinija2} alt="zelena linija2" className="hidden xl:block"></Image>
                    <Link href="/vip">
                        <button
                            className="border-2 border-white  mt-[57px]  text-white p-2 px-9 font-extrabold tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"
                        >
                            BECOME A VIP
                        </button>
                    </Link>
                    <Image src={zelenalinija2} alt="zelena linija2" className="hidden xl:block"></Image>
                </div>
            </div>

        </div>
    )
}

export default Vip