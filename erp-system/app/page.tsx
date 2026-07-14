'use client';

import LandingNavigation from "./components/landing/LandingNavigation";
import LandingHero from "./components/landing/LandingHero";
import LandingModules from "./components/landing/LandingModules";
import LandingFeatures from "./components/landing/LandingFeatures";
import LandingFooter from "./components/landing/LandingFooter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
      <LandingNavigation />
      
      <main className="flex-1">
        <LandingHero />
        <LandingModules />
        <LandingFeatures />
      </main>

      <LandingFooter />
    </div>
  );
}