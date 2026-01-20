const Stories = () => {
    return (
        <div style={{
            backgroundImage: `url('/assets/hero/shotovi.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }} className="">
            <div className="  flex flex-col md:flex-row items-center justify-center py-[40px] md:py-[80px] lg:py-[279px] px-5 gap-[36px] xl:gap-[72px]  ">
                <div className="shots"><h2 className="">STORIES <br/> & SHOTS</h2></div>
                <div className=" shots">
                    <h3 className=""><span>CAPTURE </span>THE
                        MOMENT. <br/> <span>SHARE</span> YOUR <span>INSTAGRAM</span> STORY. <br/><span>TAG</span> US VISIBLY. <br/> GET
                        <span>FREE SHOTS</span> ON THE HOUSE.</h3>
                </div>
            </div>

        </div>
    )
}

export default Stories