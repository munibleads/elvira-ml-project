"use client";

import { useState } from "react";
import WasteAssistant from "../components/WasteAssistant";
import ImpactMetrics from "../components/ImpactMetrics";

export default function Home() {

  // Reset idle state on interaction
  const handleInteraction = () => {
    // Handle any global interactions here
  };

  return (
    <div
      className="h-screen w-full relative flex items-center justify-center p-6 overflow-hidden"
      onClick={handleInteraction}
    >
      {/* Light radial gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgb(248,250,252),rgb(255,255,255),rgb(249,250,251))]" />
      </div>


      {/* Two-column layout */}
      <div className="w-full h-full max-w-6xl mx-auto grid grid-cols-12 gap-6">
        {/* Left: Assistant (60%) */}
        <div className="col-span-12 lg:col-span-7 min-h-0">
          <WasteAssistant onInteractionAction={handleInteraction} />
        </div>
        {/* Right: Metrics (40%) */}
        <div className="col-span-12 lg:col-span-5 min-h-0">
          <ImpactMetrics />
        </div>
      </div>
    </div>
  );
}
