// Complete valid TypeScript React component code
'use client';

import React from 'react';
import Link from 'next/link';

interface HomePageProps {
  sections?: Array<{ id: string; type: string; isVisible: boolean; props: any }>;
}

export default function HomePage({ sections = [] }: HomePageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#059669] selection:text-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80"
            alt="Keerthivasan B's Store Organic Harvest"
            className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-black/30 opacity-70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#059669]/90 text-white backdrop-blur-md">
            Certified Organic & Biodynamic
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight font-serif">
            Pristine Harvest & <span className="font-normal italic text-[#059669] bg-white/10 px-4 rounded-xl inline-block mt-2">Gourmet Living</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
            Experience Keerthivasan B's Store — hand-selected heirloom organics and artisanal farm-to-table delicacies delivered in pristine cold-chain packaging.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="w-full sm:w-auto px-8 py-4 bg-[#059669] hover:bg-[#047857] text-white font-medium rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore Gourmet Collection
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium rounded-full backdrop-blur-md transition-all duration-300"
            >
              Our Farming Partners
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <div className="bg-[#059669] text-white py-4 px-6 text-center text-sm font-medium tracking-wide shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs uppercase tracking-wider font-bold">Exclusive</span>
          <span>Complimentary White-Glove Cold-Chain Delivery on Orders Over $150</span>
          <Link href="/products" className="underline hover:text-slate-100 font-semibold ml-2">
            View Seasonal Catalog &rarr;
          </Link>
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-slate-900">
            Signature Handpicked Harvest
          </h2>
          <p className="text-slate-600 font-light">
            Pesticide-free, nutrient-dense produce harvested at peak ripeness from certified organic estates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[ 
            { name: "Heirloom Organic Vine Tomatoes", price: "$12.50", badge: "Estate Fresh", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80" },
            { name: "Artisanal Wild Truffle Butter", price: "$28.00", badge: "Limited Reserve", img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80" },
            { name: "Cold-Pressed Tuscan Olive Oil", price: "$45.00", badge: "Organic", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80" },
            { name: "Wild Forest Honey Comb", price: "$34.00", badge: "Raw & Unfiltered", img: "https://images.unsplash.com/photo-1587049352847-4a222e784d38?auto=format&fit=crop&w=600&q=80" }
          ].map((item, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                <img 
                  src={item.img} 
                  alt={item.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-medium bg-white/90 backdrop-blur-md text-[#059669] rounded-full shadow-sm">
                  {item.badge}
                </span>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="font-serif text-lg font-normal text-slate-900 group-hover:text-[#059669] transition-colors">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-900">{item.price}</span>
                  <button className="px-4 py-2 bg-slate-900 hover:bg-[#059669] text-white text-xs font-medium rounded-full transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lookbook Grid */}
      <section className="py-20 bg-slate-100/70 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-slate-900">
              The Artisan Pantry Lookbook
            </h2>
            <p className="text-slate-600 font-light">
              Curated culinary pairings and organic display aesthetics for the discerning host
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1506802913310-496e9bfaf20c?auto=format&fit=crop&w=600&q=80"
            ].map((img, idx) => (
              <div key={idx} className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md">
                <img src={img} alt="Lookbook item" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs uppercase tracking-widest text-[#059669] font-bold bg-white px-2.5 py-1 rounded-md">Collection 0{idx+1}</span>
                  <h4 className="font-serif text-xl mt-2 font-light">Seasonal Gourmet Selections</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#059669]">Soil Integrity & Heritage</span>
            <h2 className="text-3xl md:text-5xl font-serif font-light text-slate-900 leading-tight">
              Uncompromising Quality & Soil Integrity
            </h2>
            <p className="text-slate-600 font-light leading-relaxed">
              At Keerthivasan B's Store, we partner exclusively with generational biodynamic farmers who respect the earth's natural rhythms. Every item is hand-inspected for uncompromising flavor, vitality, and purity.
            </p>
            <div className="pt-4 border-t border-slate-200">
              <p className="font-serif italic text-slate-800 text-lg">
                "True flavor begins in living soil."
              </p>
              <p className="text-sm text-slate-500 mt-1">Keerthivasan B., Founder & Curator</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=1000&q=80"
              alt="Keerthivasan B's Store Farm Story"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-12">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-serif font-light">
              Praised by Connoisseurs & Chefs
            </h2>
            <p className="text-slate-400 font-light">Over 10,000 verified reviews from families who value supreme organic quality</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/60 backdrop-blur-md space-y-4">
              <p className="font-serif text-lg italic text-slate-200">
                &ldquo;The freshness and flavor profile of the heirloom tomatoes and berries are simply unmatched anywhere else online.&rdquo;
              </p>
              <p className="text-sm font-medium text-[#059669]">Chef Julian Vance, Michelin-Starred Consultant</p>
            </div>
            <div className="bg-slate-800/80 p-8 rounded-2xl border border-slate-700/60 backdrop-blur-md space-y-4">
              <p className="font-serif text-lg italic text-slate-200">
                &ldquo;Immaculate cold-chain packaging and produce that stays garden-fresh for days. Keerthivasan B's Store is our household standard.&rdquo;
              </p>
              <p className="text-sm font-medium text-[#059669]">Dr. Aris Thorne, Verified VIP Member</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-[#059669]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 space-y-6 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-light">
              Join Keerthivasan B's Private Harvest Circle
            </h2>
            <p className="text-slate-300 font-light">
              Receive early access to limited seasonal harvests, masterclass recipes, and 15% off your first delivery.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 pt-4">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-[#059669] hover:bg-[#047857] text-white font-medium rounded-full transition-colors shadow-lg"
              >
                Request Invitation
              </button>
            </form>
            
            <p className="text-xs text-slate-400">Strictly curated membership. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
