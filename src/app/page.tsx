import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Works } from "@/components/sections/Works";
import { Skills } from "@/components/sections/Skills";
import { DevelopmentStyle } from "@/components/sections/DevelopmentStyle";
// import { Contact } from "@/components/sections/Contact"; // 一時非表示。再表示する際はこのコメントを解除

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Works />
        <Skills />
        <DevelopmentStyle />
        {/* <Contact /> */}
      </main>
      <Footer />
    </>
  );
}
