"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GithubStats from "@/components/home/GithubStats";
import HeroTerminal from "@/components/home/HeroTerminal";
import ConstellationTree from "@/components/home/ConstellationTree";
import FeatureGrid from "@/components/home/FeatureGrid";
import LockedModal from "@/components/modals/LockedModal";
import { getLockedPage } from "@/lib/lockedPages";

export default function HomePage() {
  const router = useRouter();
  const [lockedPage, setLockedPage] = useState(null);

  const handleSelect = (key) => {
    const routes = {
      deploy: "/deploy",
      session: "/session",
      plugins: "/plugins",
      support: "/support",
      repository: "/repository",
      suggest: "/suggest",
      tools: "/tools",
      apis: "/apis",
    };

    if (routes[key]) {
      const locked = getLockedPage(routes[key]);
      if (locked) {
        setLockedPage(locked);
        return;
      }

      router.push(routes[key]);
    }
  };

  return (
    <div className="flex min-h-screen animate-rise flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-edge">
          <div className="hero-planets" aria-hidden="true">
            <span className="hero-planet hero-planet-saturn" />
            <span className="hero-planet hero-planet-ice" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-20">
            <div className="text-center lg:text-left">
              <span className="hero-chip inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold">
                Built with Baileys
              </span>
              <h1 className="hero-title mt-4 break-words font-display text-[clamp(2.25rem,10.5vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
                Astralena AI
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base lg:mx-0">
                A multifunctional WhatsApp bot. Pair your number and deploy in minutes
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-lg">
                <ConstellationTree className="mx-auto mb-2 h-auto w-44 sm:w-56 lg:w-64" />
                <GithubStats />
                <HeroTerminal />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <FeatureGrid onSelect={handleSelect} />
        </section>
      </main>
      <Footer />
      {lockedPage ? (
        <LockedModal
          title={lockedPage.title}
          status={lockedPage.status}
          message={lockedPage.message}
          onClose={() => setLockedPage(null)}
        />
      ) : null}
    </div>
  );
}
