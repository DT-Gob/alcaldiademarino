"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X, CalendarDays } from "lucide-react";
import Weather from "./Weather";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const router = useRouter();

  useEffect(() => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Intl.DateTimeFormat('es-VE', options).format(date));
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/noticias/buscar?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsSearchOpen(false);
    }
  };

  // Toggle search and ensure menu closes
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setIsMenuOpen(false);
    }
  };
  
  // Toggle menu and ensure search closes
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
        setIsSearchOpen(false);
    }
  }

  return (
    <nav className="bg-institucional shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side: Hamburger (Mobile) or Desktop Links */}
          <div className="flex items-center">
            {/* Hamburger */}
            <div className="md:hidden">
              {!isSearchOpen && (
                <Button
                  onClick={toggleMenu}
                  variant="outline"
                  size="icon"
                  aria-label="Abrir menú"
                >
                  {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              )}
            </div>
            
            {/* Desktop Logo & Links */}
            <div className={`hidden md:flex items-center ${isSearchOpen ? 'hidden' : ''}`}>
              <div className="flex-shrink-0">
                <Link href="/">
                  <Image
                    src="/images/Logo_2.png"
                    alt="Logo Alcaldia"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </Link>
              </div>
              <div className="hidden md:flex ml-6 space-x-6">
                <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">INICIO</Link>
                <Link href="/noticias" className="text-gray-700 hover:text-blue-600 font-medium">NOTICIAS</Link>
                <Link href="/directorio" className="text-gray-700 hover:text-blue-600 font-medium">DIRECTORIO</Link>
                <Link href="/entes-adscritos" className="text-gray-700 hover:text-blue-600 font-medium">ENTES ADSCRITOS</Link>
                <Link href="/galerias" className="text-gray-700 hover:text-blue-600 font-medium">GALERÍAS</Link>
              </div>
            </div>
          </div>

          {/* Center: Mobile Logo */}
          <div className="md:hidden">
            {!isSearchOpen && (
              <Link href="/">
                <Image
                  src="/images/Logo_2.png"
                  alt="Logo Alcaldia"
                  width={35}
                  height={35}
                  className="object-contain"
                />
              </Link>
            )}
          </div>

          {/* Right Side: Search, Weather, Date, Cintillo */}
          <div className="flex items-center">
            {/* Desktop items */}
            <div className="hidden md:flex items-center">
              <Weather />
              {!isSearchOpen && (
                  <div className="flex items-center mr-4">
                      <CalendarDays className="w-4 h-4 mr-2 text-gray-500" />
                      <span className="text-sm text-gray-600 font-medium capitalize">{currentDate}</span>
                  </div>
              )}
            </div>

            {/* Search (Desktop and Mobile) */}
            <div className="flex items-center">
              {isSearchOpen ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center w-full max-w-xs">
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    placeholder="Buscar..."
                    className="flex-grow"
                    autoFocus
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={toggleSearch} className="ml-2">
                    <X className="w-4 h-4" />
                  </Button>
                </form>
              ) : (
                <Button onClick={toggleSearch} size="sm" className="bg-blue-600 hover:bg-blue-700" aria-label="Buscar">
                  <Search className="w-4 h-4" />
                </Button>
              )}
            </div>

            {/* Cintillo (Desktop) */}
            {!isSearchOpen && (
                <div className="ml-4 flex-shrink-0 hidden md:block">
                    <Image
                    src="/images/cintillo.png"
                    alt="Cintillo Gobierno"
                    width={55} 
                    height={16}
                    className="object-contain"
                    />
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && !isSearchOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>INICIO</Link>
            <Link href="/noticias" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>NOTICIAS</Link>
            <Link href="/directorio" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>DIRECTORIO</Link>
            <Link href="/entes-adscritos" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>ENTES ADSCRITOS</Link>
            <Link href="/galerias" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>GALERÍAS</Link>
          </div>
        </div>
      )}
    </nav>
  );
}