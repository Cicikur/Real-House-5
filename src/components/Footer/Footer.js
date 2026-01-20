import Map from "./Map"
import FAQ from "@/components/Footer/FAQ";

const Footer = () => {
    return (
        <div className="w-full flex flex-col lg:flex-row px-5 lg:px-0 mb-10 bg-[#0e0e0e] max-w-[1200px] mx-auto">
            {/* Map section - fixed half width */}
            <div className="w-full lg:w-1/2 h-[500px] lg:h-auto lg:min-h-[700px] lg:border-r border-zinc-800">
                <Map variant="full-height"></Map>
            </div>
            {/* Contact and FAQ section - fixed half width */}
            <div className="w-full lg:w-1/2 flex flex-col">
                {/* Contact section */}
                <div className="p-5 futer">
                    <h5 className="text-2xl pb-[16px] mt-[20px] font-light tracking-wide text-zinc-400">CONTACT</h5>
                    <div className="mb-[16px]">
                        <h5 className="text-zinc-400 ">EMAIL:</h5>
                        <a href="mailto:reservations@house5.club" target="_blank"><p
                            className="text-[#adff2f]">reservations@house5.club</p></a>
                    </div>
                    <div className="">
                        <h5 className="text-zinc-400 ">PHONE:</h5>
                        <p className="text-[#adff2f]">+382 67 550 505</p>
                    </div>
                </div>

                {/* FAQ section */}
                <div className="flex-grow p-5">
                    <FAQ />

                </div>
            </div>
        </div>
    )
}

export default Footer;