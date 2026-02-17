import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Skills from "../components/Skills";
import Services from "../components/Services";
import WhyMe from "../components/WhyMe";
import TechStack from "../components/TechStack";
import Portfolio from "../components/Portfolio";
import Contact from "../components/Contact";

export default function Home() {
    return (
        <>
            <Hero />
            <Stats />
            <About />
            <Skills />
            <Services />
            <WhyMe />
            <TechStack />
            <Portfolio />
            <Contact />
        </>
    );
}
