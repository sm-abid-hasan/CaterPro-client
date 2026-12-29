import Link from "next/link";
import Logo from "@/components/common/Logo";

// Two-column layout shared by Login and Register.
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-pine-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-tight text-white">Plan the menu. Skip the back-and-forth.</h2>
          <ul className="mt-8 space-y-3 text-pine-100">
            <li className="leader"><span>Fixed price per person</span><span className="text-turmeric-300">always</span></li>
            <li className="leader"><span>Payment before the event</span><span className="text-turmeric-300">never</span></li>
            <li className="leader"><span>Dishes shown before booking</span><span className="text-turmeric-300">every time</span></li>
          </ul>
        </div>
        <p className="text-sm text-pine-300">&copy; {new Date().getFullYear()} CaterPro</p>
      </aside>

      <section className="flex flex-col justify-center bg-paper px-5 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-extrabold">{title}</h1>
          <p className="mt-2 text-ink-soft">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-6 text-center text-sm text-ink-soft">{footer}</p>
          <p className="mt-4 text-center text-sm"><Link href="/" className="font-semibold text-pine-700 hover:underline">Back to homepage</Link></p>
        </div>
      </section>
    </main>
  );
}
