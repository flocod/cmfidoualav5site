"use client"

import React, { useState } from 'react';
import { Search, Menu, X, Facebook, Twitter, Youtube, Instagram, Radio, Globe, User } from 'lucide-react';

import LogoName from '../LogoName';

export const Header: React.FC = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="w-full bg-white border-b  sticky top-0 z-50">


            {/* Main Navigation */}
            <div className="container mx-auto px-4 h-16 md:h-13 flex items-center justify-between">
                <div className='flex justify-between gap-15'>

                    {/* Logo */}
                    <div>   <LogoName className='w-[14em]' /></div>
                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center space-x-8 font-bold text-sm uppercase tracking-wide text-gray-700">
                        <a href="#" className="text-brand-blue border-b-2 border-brand-blue pb-1">La une</a>
                        <a href="#" className="hover:text-brand-blue transition-colors">En continue</a>
                        <a href="#" className="hover:text-brand-blue transition-colors">Videos</a>
                        <a href="#" className="hover:text-brand-blue transition-colors">Departement</a>
                    </nav>

                </div>

                <div className='flex justify-between '>




                    {/* Top Utility Bar (Desktop) */}
                    <div className="hidden md:flex justify-end items-center px-6 py-1 text-xs text-gray-600 border-b border-gray-100 space-x-6">
                        <div className="flex items-center space-x-2">
                            <Radio size={14} />
                            <span className="font-medium">RVC DOUALA</span>
                        </div>
                        <div className="flex items-center space-x-1 cursor-pointer">
                            <Globe size={14} />
                            <span>Français</span>
                        </div>
                        <div className="flex items-center space-x-3 border-l pl-4">
                            <User size={14} className="cursor-pointer hover:text-brand-blue" />
                            <Search size={14} className="cursor-pointer hover:text-brand-blue" />
                        </div>
                    </div>
                </div>



                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t p-4 space-y-4 shadow-lg">
                    <nav className="flex flex-col space-y-4 font-bold text-sm uppercase">
                        <a href="#" className="text-brand-blue">La une</a>
                        <a href="#" className="text-gray-700">En continue</a>
                        <a href="#" className="text-gray-700">Videos</a>
                        <a href="#" className="text-gray-700">Departement</a>
                    </nav>
                    <div className="pt-4 border-t flex items-center justify-between text-gray-600">
                        <div className="flex items-center gap-2">
                            <Radio size={16} /> <span>RVC Douala</span>
                        </div>
                        <div className="flex gap-4">
                            <Facebook size={18} />
                            <Youtube size={18} />
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};