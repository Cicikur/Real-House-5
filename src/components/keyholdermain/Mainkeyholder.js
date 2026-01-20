import Image from "next/image"
import entrance from "../../../public/assets/hero/entrance.png"
import drinks from "../../../public/assets/hero/drinks.png"
import percentage from "../../../public/assets/hero/percentage.png"

const MainKeyholder = () => {
    return (
        <div style={{
            backgroundImage: `url('/assets/hero/keyholder.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }} className="flex flex-col items-center justify-center ">

            <div
                className="deskription max-w-[1200px] w-full flex flex-col items-center justify-center mt-[32px] md:mt-[48px] lg:mt-[64px] px-5 md:px-6 lg:px-0">
                <h2 className="text-2xl md:text-3xl lg:text-4xl text-center"><span
                    className="text-[#AFFC41]">unlock</span> the ultimate nightflife</h2>
                <h6 className="text-zinc-100 text-4xl md:text-6xl lg:text-6xl font-normal uppercase tracking-[6px] md:tracking-[8px] lg:tracking-[12.80px] mt-[16px] md:mt-[20px] lg:mt-[24px] mb-[32px] md:mb-[48px] lg:mb-[64px] text-center">become
                    a <span className="text-[#AFFC41] font-bold uppercase italic">keyholder</span></h6>
                <p className="max-w-[800px] text-sm md:text-base lg:text-lg  leading-relaxed md:leading-relaxed lg:leading-relaxed">
                    Not all doors are meant to be opened by just anyone. At <span className="text-[#AFFC41] italic">House 5</span>,
                    the true magic isn&#39;t just in the
                    music, the lights, or the energy — it&#39;s in the <span
                    className="text-[#AFFC41] italic">key</span>. <br className="hidden md:block"/>The House 5 Key is
                    more than a pass; it&#39;s your
                    invitation to enter an elite circle of club-lovers, where every night feels like coming home.
                    It&#39;s
                    your personal key to <span className="text-[#AFFC41] italic">exclusive perks</span>, ensuring that
                    every step through our doors is more than just
                    another night out — it&#39;s a homecoming to the extraordinary. Becoming a keyholder means
                    you&#39;re no
                    longer just a guest; you&#39;re part of the <span
                    className="text-[#AFFC41] italic">House 5 family</span>.
                </p>
            </div>
            <div className="max-w-[800px]  w-full flex flex-col items-center justify-center mt-[40px] lg:mt-[80px]">
                <div className="mx-5 md:mx-0">
                    <h2>what awaits when you</h2>
                    <h6 className="text-[#AFFC41] text-4xl md:text-6xl lg:text-6xl font-extrabold italic uppercase tracking-[6px] md:tracking-[8px] lg:tracking-[12.80px] mt-[16px] md:mt-[20px] lg:mt-[24px] mb-[32px] md:mb-[48px] lg:mb-[64px] text-center">GET
                        YOUR KEY</h6>
                </div>
                <div className="max-w-[800px] w-full flex flex-col items-center justify-center ">
                    <div
                        className="max-w-[800px] w-full flex flex-col items-center justify-center px-5 md:px-6 lg:px-0">
                        <div
                            className="flex flex-col md:flex-row items-center justify-center gap-[20px] md:gap-[30px] lg:gap-[40px]">
                            <div
                                className="flex flex-col items-center justify-center mb-8 md:mb-0 max-w-full md:max-w-[33%]">
                                <Image src={entrance} alt="entrance" className="w-[120px] md:w-[140px] lg:w-auto"/>
                                <h6 className="mt-[24px] md:mt-[32px] lg:mt-[40px] text-[#F2F2F2] text-center font-['Archivo'] text-xl md:text-2xl lg:text-2xl font-bold italic leading-[90%] tracking-[4.8px] uppercase">no
                                    entrance fees
                                </h6>
                                <p className="text-[#F2F2F2] font-['Archivo'] text-sm md:text-base lg:text-base font-medium leading-[28px] md:leading-[32px] text-center mt-3">
                                    As a <span className="text-[#AFFC41] italic">House 5 keyholder</span>, you skip the
                                    lines and <span className="text-[#AFFC41] italic">enter free</span> - no waiting,
                                    just seamless access.
                                </p>
                            </div>

                            <div
                                className="flex flex-col items-center justify-center mb-8 md:mb-0 max-w-full md:max-w-[33%]">
                                <Image src={drinks} alt="drinks" className="w-[120px] md:w-[140px] lg:w-auto"/>
                                <h6 className="mt-[24px] md:mt-[32px] lg:mt-[40px] text-[#F2F2F2] text-center font-['Archivo'] text-xl md:text-2xl lg:text-2xl font-bold italic leading-[90%] tracking-[4.8px] uppercase">30%
                                    off on all drinks
                                </h6>
                                <p className="text-[#F2F2F2] font-['Archivo'] text-sm md:text-base lg:text-base font-medium leading-[28px] md:leading-[32px] text-center mt-3">
                                    Your key is more than a symbol - it&#39;s your pass to exclusive perks. Enjoy <span
                                    className="text-[#AFFC41] italic">30% off all drinks.</span>
                                </p>
                            </div>

                            <div className="flex flex-col items-center justify-center max-w-full md:max-w-[33%]">
                                <Image src={percentage} alt="percentage" className="w-[120px] md:w-[140px] lg:w-auto"/>
                                <h6 className="mt-[24px] md:mt-[32px] lg:mt-[40px] text-[#F2F2F2] text-center font-['Archivo'] text-xl md:text-2xl lg:text-2xl font-bold italic leading-[90%] tracking-[4.8px] uppercase">discount
                                    bracelets
                                </h6>
                                <p className="text-[#F2F2F2] font-['Archivo'] text-sm md:text-base lg:text-base font-medium leading-[28px] md:leading-[32px] text-center mt-3">
                                    Share the experience with <span className="text-[#AFFC41] italic">friends</span> -
                                    your personalized bracelets give them <span className="text-[#AFFC41] italic">15% off.</span>
                                </p>
                            </div>
                        </div>

                        <div className="mt-[40px] md:mt-[50px] lg:mt-[64px] mb-[24px]">
                            <p className=" px-5  text-[#F2F2F2] font-['Archivo'] text-sm md:text-base lg:text-base font-medium leading-[28px] md:leading-[32px]">
                                As a <span className="text-[#AFFC41] italic">House 5 keyholder</span>, the doors are
                                always open for you. <span className="text-[#AFFC41] italic">No entrance fees</span>, no
                                waiting — just step inside and own the night with effortless access to the most
                                exclusive experience. Your key isn&#39;t just a symbol; it&#39;s your <span
                                className="text-[#AFFC41] italic">all-access pass to unforgettable nights.</span> When
                                you hold the House 5 Key, the rules change in your favor. <span
                                className="text-[#AFFC41] italic">Enjoy 30% off on all drinks</span>, because this is
                                your house, your night, and your moment to indulge in the privileges reserved for those
                                who truly belong. While exclusivity isn&#39;t meant to be kept to yourself, as a keyholder,
                                you can share the experience with your closest circle. <span
                                className="text-[#AFFC41] italic">Your personalized bracelets grant your guests 15% off on drinks</span>,
                                making sure that those who step inside with you feel a true sense of belonging, as if
                                they&#39;ve come home. After all, a true keyholder never drinks alone.
                                <br/><br/>
                                At House 5, being a guest is one thing, but being a keyholder means you truly belong.
                                It&#39;s more than a status - it&#39;s an unspoken connection to the heartbeat of the night, a
                                home among those who know what it means to enter a world of exclusivity.
                            </p>
                        </div>
                    </div>
                    {/*<button*/}
                    {/*    className="border-2 border-[#AFFC41]  mt-[52px] mb-[88px]  text-[#AFFC41] p-2 px-9 font-bold tracking-[4px] transition duration-300 ease-in-out transform hover:bg-[#AFFC41] hover:border-[#AFFC41] hover:text-black hover:scale-105 active:scale-95 active:bg-[#92d739] active:text-black"*/}
                    {/*>*/}
                    {/*    GET YOUR KEY*/}
                    {/*</button>*/}
                </div>
            </div>

        </div>
    )
}


export default MainKeyholder