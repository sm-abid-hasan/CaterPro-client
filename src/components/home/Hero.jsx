"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Handshake } from "lucide-react";
import SafeImage from "@/components/common/SafeImage";

const HERO_IMAGE = "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=70";

// The hero shows the CaterPro pricing idea as a printed menu card.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-pine-900 text-white">
      <div className="absolute inset-0 opacity-25">
        <SafeImage src={HERO_IMAGE} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-pine-900 via-pine-900/90 to-pine-900/60" />

      <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Book the feast now. Pay when the last plate is served.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pine-100">
            CaterPro brings verified caterers, fixed per-person prices and simple event tracking into one place. Compare packages, see every dish before you book, and pay only after your event is done.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/packages" className="btn-accent px-6 py-3 text-base">
              Explore Catering Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/register?type=partner" className="btn border border-white/40 px-6 py-3 text-base text-white hover:bg-white/10">
              <Handshake className="h-4 w-4" /> Become a Catering Partner
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto w-full max-w-md"
        >
          <div className="rounded-2xl border-2 border-turmeric-300 bg-paper p-1.5 shadow-lift">
            <div className="rounded-xl border border-dashed border-pine-300 bg-white px-6 py-7 text-ink">
              <p className="text-center font-display text-sm font-bold text-turmeric-600">Sample booking</p>
              <h2 className="mt-1 text-center font-display text-2xl font-extrabold text-pine-900">Wedding Feast Package</h2>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="leader"><span>Kacchi Biryani</span><span className="text-pine-600">included</span></li>
                <li className="leader"><span>Chicken Roast &amp; Rezala</span><span className="text-pine-600">included</span></li>
                <li className="leader"><span>Borhani &amp; Firni</span><span className="text-pine-600">included</span></li>
                <li className="leader"><span>Service staff &amp; setup</span><span className="text-pine-600">included</span></li>
              </ul>

              <div className="mt-6 space-y-2 border-t-2 border-pine-800 pt-4">
                <p className="leader text-sm"><span className="text-ink-soft">Price per person</span><span className="font-semibold">BDT 500</span></p>
                <p className="leader text-sm"><span className="text-ink-soft">Guests</span><span className="font-semibold">100</span></p>
                <p className="leader pt-1"><span className="font-display text-lg font-bold text-pine-900">Total, paid after the event</span><span className="font-display text-lg font-extrabold text-pine-900">BDT 50,000</span></p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
