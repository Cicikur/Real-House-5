import Hero from "@/components/Hero/Hero";
import Description from "@/components/description/Description";
import Events from "@/components/events/Events";
import Vip from "@/components/vip/Vip";
import Stories from "@/components/stories/Stories";
import Party from "@/components/party/Party";
import PrivateEvents from "@/components/private events/PrivateEvents";
import Gallery from "@/components/Gallery/Gallery";
import NavigationBar from "@/components/navbar/NavigationBar";
import Footer from "@/components/Footer/Footer";

export default function Home() {
    return (
        <div className="">
            <NavigationBar/>
            <section id="hero">
                <Hero />
            </section>
            <section id="about">
                <Description />
            </section>
            <section id="events">
                <Events />
            </section>
            <section id="vip">
                <Vip />
            </section>
            <section id="stories">
                <Stories />
            </section>
            {/*<section id="party">*/}
            {/*    <Party />*/}
            {/*</section>*/}
            <section id="private-events">
                <PrivateEvents />
            </section>
            <section id="gallery">
                <Gallery />
            </section>
            <section id="footer">
                <Footer />
            </section>
        </div>
    );
}