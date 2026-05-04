import { EntryAnimation } from "@/components/EntryAnimation";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center overflow-x-hidden">
      <EntryAnimation />
      <Hero />
      <Work />
      <Services />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
