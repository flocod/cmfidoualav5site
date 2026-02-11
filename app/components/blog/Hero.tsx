import React from 'react';
import { HERO_DATA } from '@/lib/constants';

export const Hero: React.FC = () => {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row gap-8 items-start">

                {/* Left Content */}
                <div className="w-full lg:w-5/12 space-y-6">
                    <span className="inline-block bg-brand-blue text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        {HERO_DATA.tag}
                    </span>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-black leading-tight text-gray-900">
                        {HERO_DATA.title}
                    </h1>

                    <p className="text-gray-600 text-lg leading-relaxed">
                        {HERO_DATA.description}
                    </p>
                </div>

                {/* Right Image */}
                <div className="w-full lg:w-7/12 relative group cursor-pointer overflow-hidden rounded-sm">
                    <img
                        src={HERO_DATA.image}
                        alt={HERO_DATA.title}
                        className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay gradient for readability if text was on image, though design separates them. Adding subtle gradient for depth. */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>

                    {/* Optional overlaid text for visual interest if needed, but design keeps it clean */}
                    <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 text-white max-w-md">
                        <span className="bg-white/20 backdrop-blur-sm px-2 py-1 text-xs uppercase font-semibold">Info</span>
                        <p className="text-sm mt-2 font-medium opacity-90">The annual Forty-day Praise, Prayer, and Fasting Crusade (PPFC)</p>
                    </div>
                </div>

            </div>
        </section>
    );
};