"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useProducts } from '@/hooks/useProducts';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { ChevronLeft, ChevronRight, Sparkles, Heart, ShoppingBag, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function HomePage() {
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  // Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      id: 1,
      subtitle: "The Royal Trousseau Collection",
      title: "Handcrafted Zardozi Lehengas",
      description: "Exquisite bridal masterpieces intricately embroidered by master artisans over 300+ hours.",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Explore Bridal Edit",
      ctaLink: "/products?category=lehengas",
    },
    {
      id: 2,
      subtitle: "Bespoke Couture 2025",
      title: "Regal Heritage Sarees & Anarkalis",
      description: "Timeless banarasi silks and flowing velvet silhouettes designed for your most precious celebrations.",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Book Virtual Appointment",
      ctaLink: "/appointments",
    },
    {
      id: 3,
      subtitle: "Artisanal Masterpieces",
      title: "The Heirloom Edit by Keerthivasan B",
      description: "Experience unmatched luxury with custom color matching and personalized monogram embroidery.",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Discover Trousseau",
      ctaLink: "/products?collection=heirloom",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Banner Slider */}
      <section className="relative bg-slate-900 text-white overflow-hidden min-h-[600px] lg:min-h-[700px] flex items-center">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover object-center brightness-75 scale-105 transform transition-transform duration-10000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />
            </div>

            {/* Slide Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full h-full flex items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center space-x-2 bg-emerald-600/30 border border-emerald-500/40 px-3.5 py-1.5 rounded-full text-emerald-300 text-xs sm:text-sm font-medium tracking-wide uppercase mb-6 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>{slide.subtitle}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 font-['Space_Grotesk'] leading-[1.1] text-white">
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed font-light">
                  {slide.description}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={slide.ctaLink}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-4 rounded-xl shadow-lg shadow-emerald-900/30 transition-all transform hover:-translate-y-0.5 flex items-center space-x-3 text-base"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/appointments"
                    className="border border-slate-400/40 hover:border-white text-white font-medium px-8 py-4 rounded-xl transition-all backdrop-blur-sm hover:bg-white/10 text-base"
                  >
                    Book Bridal Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/50 hover:bg-emerald-600 text-white p-3 rounded-full backdrop-blur-md border border-white/10 transition-colors hidden sm:block"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-slate-900/50 hover:bg-emerald-600 text-white p-3 rounded-full backdrop-blur-md border border-white/10 transition-colors hidden sm:block"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-emerald-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Value Proposition Bar */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">100% Authentic Zardozi</h3>
                <p className="text-sm text-slate-600">Handcrafted by generational artisans</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Insured Global Shipping</h3>
                <p className="text-sm text-slate-600">Safe delivery for your bridal treasures</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Bespoke Customization</h3>
                <p className="text-sm text-slate-600">Tailored to your exact measurements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bridal Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Keerthivasan B Signature</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-['Space_Grotesk']">
              Curated Bridal Masterpieces
            </h2>
          </div>
          <Link
            href="/products"
            className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
          >
            <span>View Entire Trousseau</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-96 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => {
              const isWishlisted = wishlist.some((item) => item.id === product.id);
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={() => (isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product))}
                      className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-colors ${
                        isWishlisted
                          ? 'bg-rose-500 text-white'
                          : 'bg-white/80 text-slate-700 hover:bg-white'
                      }`}
                      aria-label="Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-slate-900/80 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full">
                        {product.category || 'Bridal Lehenga'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-semibold text-slate-900 hover:text-emerald-600 transition-colors line-clamp-1 font-['Space_Grotesk'] text-lg">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-slate-500 text-sm mt-1 line-clamp-2">
                        {product.description || 'Intricate zardozi embroidery with handcrafted silk detailing.'}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-xl font-bold text-slate-900 font-['Space_Grotesk']">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white p-3 rounded-xl transition-all flex items-center space-x-2 font-medium text-sm"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Atelier Experience Banner */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=80"
            alt="Atelier Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Bespoke Services
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6 font-['Space_Grotesk']">
            Schedule Your Private Bridal Fitting
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 font-light">
            Visit our flagship studio or connect via a virtual consultation with Keerthivasan B for customized color palettes, bespoke embroidery designs, and tailored trousseau curations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/appointments"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-4 rounded-xl shadow-lg transition-all"
            >
              Book Appointment
            </Link>
            <Link
              href="/size-guide"
              className="border border-slate-500 hover:border-white text-white font-medium px-8 py-4 rounded-xl transition-all"
            >
              View Size Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
