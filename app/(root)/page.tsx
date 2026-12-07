import HomeSection from "@/portfolio/components/Home";
import Projects from "@/portfolio/components/Projects";
import Experiences from "@/portfolio/components/Experiences";
import {
  AboutAndStackColumn,
  CredentialsBand,
} from "@/portfolio/components/Skills-certificates";
import ContactSection from "@/portfolio/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col divide-y divide-border">
      <HomeSection />
      <Projects />
      <Experiences />
      <AboutAndStackColumn />
      <CredentialsBand />
      <ContactSection />
    </div>
  );
}
