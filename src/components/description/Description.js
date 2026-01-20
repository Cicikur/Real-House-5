import house5 from "../../../public/assets/hero/house5.png"
import Image from "next/image"
import "./descriptions.css"


const Description = () => {
    return (
        <div className="w-full card">
            <div className="max-w-[800px] mx-auto  ">
                <div className="flex flex-col items-center justify-center gap-[23.91px]  ">
                    <Image src={house5} alt="house5" className=" max-w-[200px] md:max-w-[252px] mt-[40px]"></Image>
                    <h3 className="uppercase">have <span>the night</span> of your <span>life</span></h3>
                </div>
                <div className="mt-[23.91px] pb-[56px] px-5 lg:px-0 deskription">
                    <p>
                        In the heart of <span className="text-[#AFFC41] italic">Tivat</span>, where music, luxury, and
                        unforgettable experiences come together, House 5
                        stands as the ultimate destination for nightlife enthusiasts. <span
                        className="text-[#AFFC41] italic">House 5</span> offers a unique experience
                        that cannot be found anywhere else in the area. With two bars on the ground and first levels, a
                        DJ
                        booth on the first, and dance areas on both, the energy never stops. <br/>
                        For a more exclusive experience, our <span className="text-[#AFFC41] italic">VIP</span> section
                        offers unmatched personal service and private
                        space, elevating your night to the next level.

                    </p>
                    <p className="mt-[23.91px]">
                        But <span className="text-[#AFFC41] italic">House 5</span> is more than just a building -
                        it&#39;s a
                        home, a sanctuary for those who seek excitement
                        and luxury. It’s where <span className="text-[#AFFC41] italic">Tivat&#39;s</span> most stylish
                        crowd gathers to celebrate life, music, and the magic of
                        the night. And at the center of this house lies the key - quite literally. <span
                        className="text-[#AFFC41] italic">House 5</span> holds
                        a secret, a
                        privilege reserved for those who truly belong.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Description
