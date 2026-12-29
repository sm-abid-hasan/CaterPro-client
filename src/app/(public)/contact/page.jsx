"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { api } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    try {
      const res = await api.post("/contact", form);
      toast.success(res.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="bg-pine-900 py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Contact us</h1>
          <p className="mt-2 text-pine-100">Questions about a booking or becoming a partner? Send us a message.</p>
        </div>
      </section>

      <div className="container-page grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          {[
            { icon: MapPin, title: "Visit us", text: "House 12, Road 5, Banani, Dhaka 1213" },
            { icon: Phone, title: "Call us", text: "+880 1700-000000 (9am - 8pm)" },
            { icon: Mail, title: "Email us", text: "hello@caterpro.com" },
          ].map((item) => (
            <div key={item.title} className="card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-pine-100 text-pine-700"><item.icon className="h-5 w-5" /></span>
              <div>
                <h2 className="text-base font-bold">{item.title}</h2>
                <p className="text-sm text-ink-soft">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="card space-y-5 p-6" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="c-name">Your name</label>
              <input id="c-name" className="input" value={form.name} onChange={update("name")} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>
            <div>
              <label className="label" htmlFor="c-email">Email</label>
              <input id="c-email" type="email" className="input" value={form.email} onChange={update("email")} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="c-subject">Subject (optional)</label>
            <input id="c-subject" className="input" value={form.subject} onChange={update("subject")} />
          </div>
          <div>
            <label className="label" htmlFor="c-message">Message</label>
            <textarea id="c-message" rows={5} className="input" value={form.message} onChange={update("message")} />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>
          <button className="btn-primary" disabled={sending}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
    </>
  );
}
