"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface McLarenExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function McLarenExperience({ scrollYProgress }: McLarenExperienceProps) {
    // Scroll phases
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.30], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.30], [0, -50]);

    const designOpacity = useTransform(scrollYProgress, [0.30, 0.38, 0.60, 0.66], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.30, 0.38, 0.60, 0.66], [50, 0, 0, -50]);

    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.74, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 0.74], [50, 0]);

    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 flex flex-col justify-center">

            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter uppercase mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                    {carData.hero.title}
                </h1>
                <p className="text-xl md:text-2xl text-mclaren-orange tracking-widest font-mono mb-8">
                    {carData.hero.price}
                </p>
                <button className="pointer-events-auto px-8 py-3 bg-mclaren-orange text-black font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 clip-path-slant">
                    {carData.hero.cta}
                </button>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute inset-0 flex items-center justify-start px-8 md:px-24"
            >
                <div className="max-w-2xl glass-panel p-8 md:p-12 border-l-4 border-mclaren-orange">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white uppercase opacity-80">
                        {carData.design.title}
                    </h2>
                    <p className="text-lg md:text-xl leading-relaxed text-gray-300 font-light">
                        {carData.design.description}
                    </p>
                </div>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute inset-0 flex items-center justify-end px-8 md:px-24"
            >
                <div className="text-right">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white uppercase opacity-80 border-b-2 border-mclaren-orange inline-block pb-2">
                        {carData.engine.title}
                    </h2>
                    <div className="space-y-6">
                        {carData.engine.specs.map((spec, index) => (
                            <div key={index} className="flex flex-col items-end">
                                <span className="text-sm text-mclaren-orange uppercase tracking-widest mb-1">
                                    {spec.label}
                                </span>
                                <span className="text-2xl md:text-4xl font-mono font-medium">
                                    {spec.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* GLOBAL HUD ELEMENTS */}
            <div className="absolute bottom-8 left-8 text-xs text-gray-500 font-mono tracking-widest">
                SYSTEM: P1-HYBRID // OVERSCROLL ACTIVE
            </div>
            <div className="absolute top-24 right-8 w-px h-32 bg-gradient-to-b from-transparent via-mclaren-orange to-transparent opacity-50"></div>
        </div>
    );
}
