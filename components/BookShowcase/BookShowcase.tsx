"use client";

import dynamic from "next/dynamic";

// Dynamic imports with no SSR to prevent hydration issues
const DesktopCoverFlow = dynamic(() => import("./DesktopCoverFlow"), {
  ssr: false,
});

const MobileArcScroll = dynamic(() => import("./MobileArcScroll"), {
  ssr: false,
});

export default function BookShowcase() {
  return (
    <section className="bg-charcoal-deep">
      {/* Desktop version */}
      <div className="hidden md:block">
        <DesktopCoverFlow />
      </div>

      {/* Mobile version */}
      <div className="md:hidden">
        <MobileArcScroll />
      </div>
    </section>
  );
}
