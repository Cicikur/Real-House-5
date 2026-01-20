import Image from 'next/image'
import house5 from "../../../public/assets/hero/house5.png"
import "./hero.css"
import house from "../../../public/assets/hero/house.svg"

const Hero = () => {
    return (
        <div className=" flex flex-col items-center justify-center bg-white  "
             style={{
                 backgroundImage: `url('/assets/hero/hero.png')`,
                 backgroundSize: 'cover',
                 backgroundPosition: 'center'
             }}>
            <div className="flex flex-col items-center justify-center gap-[69px] mt-[100px] md:mt-[137px]">
                <div className="flex flex-col justify-center items-center gap-[40px] heroj">
                    <h3>THE <span>FANTASY</span> WILL LEAD YOU <span>HERE</span></h3>
                    <Image src={house5} alt="house5" className="max-w-[300px] md:max-w-full md:max-h-[149px]"></Image>
                    <h1 className="">THE <span>BEST</span> NIGHTCLUB IN <span>TIVAT</span></h1>
                </div>
                <div   className="mb-[30px] animate-bounce">
                    <Image src={house} alt="house"></Image>
                </div>
            </div>
        </div>
    )
}

export default Hero;