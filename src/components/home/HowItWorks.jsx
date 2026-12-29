"use client";
import { motion } from "framer-motion";
import { Search, ClipboardList, BadgeCheck, PartyPopper } from "lucide-react";

const steps = [
  { icon: Search, title: "Explore catering packages", text: "Browse fixed-price packages and see every dish that is included." },
  { icon: ClipboardList, title: "Submit your event requirements", text: "Share the date, place and guest count. The total is calculated for you." },
  { icon: BadgeCheck, title: "Confirm your booking", text: "The caterer accepts your request. No payment is needed at this stage." },
  { icon: PartyPopper, title: "Enjoy your event", text: "Pay the full amount securely after the service is delivered." },
];

export default function HowItWorks() {
  return (
    <section className="section bg-paper">
      <div className="container-page">
        <h2 className="section-title">How CaterPro works</h2>
        <p className="section-sub">Four simple steps from first idea to the last dessert.</p>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="card relative p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pine-700 text-turmeric-300">
                <step.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 text-xs font-bold text-turmeric-600">Step {index + 1}</p>
              <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
