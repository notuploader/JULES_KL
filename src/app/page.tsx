import Certifications from "@/components/Certifications";
import FoundersMessage from "@/components/FoundersMessage";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import WhyTrustUs from "@/components/WhyTrustUs";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Timeline />
            <FoundersMessage />
            <Certifications />
            <WhyTrustUs />
          </div>
        </main>
      </div>
    </div>
  );
}
