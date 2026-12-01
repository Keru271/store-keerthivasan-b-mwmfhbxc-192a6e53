'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Hero Showcase */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80"
            alt="Hero Background"
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs uppercase tracking-widest font-semibold bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-full">
            Estate Harvest 2025
          </span>
          <h1 className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-none">
            Pristine Harvest &amp; Luxury Organics
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-light">
            Experience Keerthivasan B&apos;s Store — hand-selected heirloom organics and artisanal farm-to-table delicacies delivered in pristine cold-chain packaging.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-full transition-all shadow-lg shadow-emerald-900/30"
            >
              Explore Gourmet Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */} 
      <section className="bg-emerald-950 text-emerald-100 py-4 px-6 border-y border-emerald-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center md:text-left">
            <span className="px-2.5 py-1 text-xs font-bold bg-emerald-800 text-emerald-200 rounded uppercase tracking-wider">
              Exclusive
            </span>
            <p className="text-sm md:text-base font-medium">
              Complimentary White-Glove Cold-Chain Delivery on Orders Over $150
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs md:text-sm font-semibold uppercase tracking-wider underline underline-offset-4 hover:text-white transition-colors"
          >
            View Seasonal Catalog &rarr;
          </Link>
        </div>
      </section>

      {/* Featured Products Grid */} 
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest block mb-2">Estate Fresh</span>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Signature Handpicked Harvest
          </h2>
          <p className="text-slate-600">
            Pesticide-free, nutrient-dense produce harvested at peak ripeness from certified organic estates.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className="group rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden hover:shadow-xl transition-all">
              <div className="relative h-64 w-full bg-slate-200 overflow-hidden">
                <Image
                  src={`https://images.unsplash.com/photo-${1500000000000 + item * 12345}?auto=format&fit=crop&w=600&q=80`}
                  alt="Product"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-xs text-emerald-600 font-semibold uppercase">Organic Estate</span>
                <h3 className="font-['Space_Grotesk'] font-bold text-lg text-slate-900 mt-1">
                  Heirloom Harvest No. {item}
                </h3>
                <p className="text-slate-500 text-sm mt-1">Freshly harvested daily</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-slate-900">$24.00</span>
                  <button className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-full hover:bg-emerald-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Lookbook Gallery */}
      <section className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
              The Artisan Pantry Lookbook
            </h2>
            <p className="text-slate-600">
              Curated culinary pairings and organic display aesthetics for the discerning host
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1506802913310-496e9bfaf20c?auto=format&fit=crop&w=600&q=80"
            ].map((url, idx) => (
              <div key={idx} className="relative h-96 rounded-2xl overflow-hidden shadow-md group">
                <Image src={url} alt="Lookbook" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-8">
                  <span className="text-white font-['Space_Grotesk'] font-semibold text-xl">
                    Curated Collection 0{idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story & Values */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest block mb-2">Our Heritage</span>
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
              Uncompromising Quality &amp; Soil Integrity
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              At Keerthivasan B&apos;s Store, we partner exclusively with generational biodynamic farmers who respect the earth&apos;s natural rhythms. Every item is hand-inspected for uncompromising flavor, vitality, and purity.
            </p>
            <blockquote className="border-l-2 border-emerald-600 pl-4 italic text-slate-700 font-medium">
              &ldquo;At Keerthivasan B&apos;s Store, we ensure only supreme quality reaches your table.&rdquo;
              <span className="block not-italic text-sm text-slate-500 mt-1 font-bold">— Keerthivasan B., Founder &amp; Curator</span>
            </blockquote>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=1000&q=80"
              alt="Brand Story"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-24 bg-emerald-950 text-white px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest block mb-2">Testimonials</span>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Praised by Connoisseurs &amp; Chefs
          </h2>
          <p className="text-emerald-200/80 mb-16">
            Over 10,000 verified reviews from families who value supreme organic quality
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div className="bg-emerald-900/40 p-8 rounded-2xl border border-emerald-800">
              <p className="text-lg text-emerald-100 italic mb-6">
                &ldquo;The freshness and flavor profile of the heirloom tomatoes and berries are simply unmatched anywhere else online.&rdquo;
              </p>
              <span className="font-bold text-white block">Chef Julian Vance</span>
              <span className="text-xs text-emerald-400">Michelin-Starred Consultant</span>
            </div>
            <div className="bg-emerald-900/40 p-8 rounded-2xl border border-emerald-800">
              <p className="text-lg text-emerald-100 italic mb-6">
                &ldquo;Immaculate cold-chain packaging and produce that stays garden-fresh for days. Keerthivasan B&apos;s Store is our household standard.&rdquo;
              </p>
              <span className="font-bold text-white block">Dr. Aris Thorne</span>
              <span className="text-xs text-emerald-400">Verified VIP Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & VIP Club */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
          Join Keerthivasan B&apos;s Private Harvest Circle
        </h2>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
          Receive early access to limited seasonal harvests, masterclass recipes, and 15% off your first delivery.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-5 py-3.5 rounded-full border border-slate-300 focus:outline-none focus:border-emerald-600 text-sm"
            required
          />
          <button
            type="submit"
            className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-full text-sm transition-all shadow-md"
          >
            Request Invitation
          </button>
        </form>
        <p className="text-xs text-slate-400 mt-4">
          Strictly curated membership. Unsubscribe at any time.
        </p>
      </section>
    </div>
  );
}
