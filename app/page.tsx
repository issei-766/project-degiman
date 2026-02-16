import { Header, Footer } from "@/components/layout";
import {
  Hero,
  EmotionMessageSection,
  AboutSection,
  Achievements,
  Members,
  Features,
  LinkCards,
  CTA,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <EmotionMessageSection />
        <AboutSection />
        <Achievements />
        <Members />
        <Features />
        <LinkCards />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
