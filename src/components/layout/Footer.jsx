"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/common/Logo";

// The new X logo (not the old Twitter bird)
function XLogo({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");

  // Newsletter is UI only (as required): we just show a message.
  function subscribe(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error("Please enter a valid email address.");
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  const social = [
    { label: "Facebook", icon: <Facebook className="h-5 w-5" />, href: "https://facebook.com" },
    { label: "X", icon: <XLogo />, href: "https://x.com" },
    { label: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "https://instagram.com" },
    { label: "LinkedIn", icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com" },
  ];

  return (
    <footer className="bg-pine-900 text-pine-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-pine-200">
            CaterPro connects you with trusted catering partners. Pick a fixed-price package, book your event and pay only after the food is served.
          </p>
          <div className="mt-5 flex gap-3">
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-lg bg-pine-800 text-pine-100 transition hover:bg-turmeric-400 hover:text-pine-900">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-bold text-white">Quick links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[["Home", "/"], ["Catering Services", "/packages"], ["About Us", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
              <li key={href}><Link href={href} className="text-pine-200 hover:text-turmeric-300">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold text-white">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-pine-200">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" /> House 12, Road 5, Banani, Dhaka 1213</li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" /> +880 1700-000000</li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-turmeric-300" /> hello@caterpro.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold text-white">Newsletter</h4>
          <p className="mt-4 text-sm text-pine-200">Seasonal menus and offers, once a month.</p>
          <form onSubmit={subscribe} className="mt-3 flex gap-2">
            <label htmlFor="newsletter" className="sr-only">Email address</label>
            <input id="newsletter" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="min-w-0 flex-1 rounded-lg border border-pine-700 bg-pine-800 px-3 py-2 text-sm text-white placeholder:text-pine-300 focus:border-turmeric-300 focus:outline-none" />
            <button className="btn-accent">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-pine-800 py-5 text-center text-xs text-pine-300">
        &copy; {new Date().getFullYear()} CaterPro. All rights reserved.
      </div>
    </footer>
  );
}
