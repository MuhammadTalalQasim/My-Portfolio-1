import Hero from "@/components/Hero";
import About from "@/components/About";
import StatsCounter from "@/components/StatsCounter";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import RecommendationForm from "@/components/RecommendationForm";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <About />
            <StatsCounter />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <RecommendationForm />
            <Footer />
        </main>
    );
}
