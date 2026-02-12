"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import McLarenScrollCanvas from "@/components/McLarenScrollCanvas";
import McLarenExperience from "@/components/McLarenExperience";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-mclaren-black min-h-screen">
      <Navbar />

      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 0: Canvas Background */}
          <div className="absolute inset-0 z-0">
            <McLarenScrollCanvas scrollYProgress={scrollYProgress} />
          </div>

          {/* Layer 10: HUD Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <McLarenExperience scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </section>

      {/* Footer / Additional Content */}
      <div className="relative z-20 bg-mclaren-black py-24 px-8 border-t border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4 uppercase text-mclaren-orange">Specifications</h3>
              <p className="text-gray-400">Full technical breakdown coming soon.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 uppercase text-mclaren-orange">Features</h3>
              <p className="text-gray-400">Track mode, IPAS, DRS enabled.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 uppercase text-mclaren-orange">Contact</h3>
              <p className="text-gray-400">inquire@mclaren.com</p>
            </div>
          </div>
          <div className="mt-24 text-center text-gray-600 text-sm">
            © 2024 McLaren Automotive Limited. All rights reserved.
          </div>
        </div>
      </div>
    </main>
  );
}
