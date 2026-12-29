import { ShieldCheck, Layers, Tag, CalendarClock, Lock } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Verified catering partners", text: "Every caterer is approved by our admin team before publishing packages." },
  { icon: Layers, title: "Flexible catering packages", text: "From 20-guest family dinners to 500-guest weddings, pick what fits." },
  { icon: Tag, title: "Transparent pricing", text: "One fixed price per person. No hidden fees, no haggling." },
  { icon: CalendarClock, title: "Easy booking management", text: "Track every request and event stage from your dashboard." },
  { icon: Lock, title: "Secure online payments", text: "Pay once, after the service, through a verified payment gateway." },
];

export default function WhyChoose() {
  return (
    <section className="section bg-pine-900 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="section-title text-white">Why choose CaterPro?</h2>
          <p className="mt-3 max-w-md text-pine-100">
            We designed the booking flow around trust: you see the menu first, the price never changes, and the payment comes last.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="rounded-xl border border-pine-700 bg-pine-800/60 p-5">
              <r.icon className="h-6 w-6 text-turmeric-300" />
              <h3 className="mt-3 text-base font-bold text-white">{r.title}</h3>
              <p className="mt-1 text-sm text-pine-200">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
