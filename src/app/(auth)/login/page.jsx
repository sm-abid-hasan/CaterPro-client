//Corrected
// "use client";
// import { Suspense, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import AuthShell from "@/components/auth/AuthShell";
// import GoogleButton from "@/components/auth/GoogleButton";
// import { authClient } from "@/lib/auth-client";
// import { clearTokenCache } from "@/lib/api";

// function LoginForm() {
//   const router = useRouter();
//   const params = useSearchParams();
//   // Only allow redirects to pages inside our own site.
//   const redirectParam = params.get("redirect");
//   const redirect = redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//") ? redirectParam : "/dashboard";

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const next = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
//     if (!form.password) next.password = "Please enter your password.";
//     setErrors(next);
//     if (Object.keys(next).length) return;

//     setLoading(true);
//     const { error } = await authClient.signIn.email({ email: form.email.trim(), password: form.password });
//     if (error) {
//       setLoading(false);
//       const message = error.status === 401 || /invalid/i.test(error.message || "") ? "Incorrect email or password." : error.message || "Login failed. Please try again.";
//       return toast.error(message);
//     }
//     clearTokenCache();
//     toast.success("Welcome back!");
//     router.replace(redirect);
//     router.refresh();
//   }

//   return (
//     <AuthShell
//       title="Welcome back"
//       subtitle="Log in to manage your bookings and events."
//       footer={<>New to CaterPro? <Link href="/register" className="font-semibold text-pine-700 hover:underline">Create an account</Link></>}
//     >
//       <GoogleButton callbackURL={redirect} />
//       <div className="my-6 flex items-center gap-3 text-xs text-ink-faint"><span className="h-px flex-1 bg-line" /> or log in with email <span className="h-px flex-1 bg-line" /></div>

//       <form onSubmit={handleSubmit} className="space-y-5" noValidate>
//         <div>
//           <label className="label" htmlFor="email">Email</label>
//           <input id="email" type="email" autoComplete="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
//           {errors.email && <p className="field-error">{errors.email}</p>}
//         </div>
//         <div>
//           <label className="label" htmlFor="password">Password</label>
//           <div className="relative">
//             <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" className="input pr-11" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
//             <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint" aria-label={showPassword ? "Hide password" : "Show password"}>
//               {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//             </button>
//           </div>
//           {errors.password && <p className="field-error">{errors.password}</p>}
//         </div>
//         <button className="btn-primary w-full py-3" disabled={loading}>
//           {loading && <Loader2 className="h-4 w-4 animate-spin" />} {loading ? "Logging in..." : "Log in"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

// export default function LoginPage() {
//   return (
//     <Suspense fallback={null}>
//       <LoginForm />
//     </Suspense>
//   );
// }

// test one
// "use client";
// import { Suspense, useState } from "react";
// import Link from "next/link";
// import { useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import { Eye, EyeOff, Loader2 } from "lucide-react";
// import AuthShell from "@/components/auth/AuthShell";
// import GoogleButton from "@/components/auth/GoogleButton";
// import { authClient } from "@/lib/auth-client";
// import { clearTokenCache } from "@/lib/api";

// function LoginForm() {
//   const params = useSearchParams();
//   // Only allow redirects to pages inside our own site.
//   const redirectParam = params.get("redirect");
//   const redirect =
//     redirectParam &&
//     redirectParam.startsWith("/") &&
//     !redirectParam.startsWith("//")
//       ? redirectParam
//       : "/dashboard";

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const next = {};
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
//       next.email = "Please enter a valid email address.";
//     if (!form.password) next.password = "Please enter your password.";
//     setErrors(next);
//     if (Object.keys(next).length) return;

//     setLoading(true);
//     const { error } = await authClient.signIn.email({
//       email: form.email.trim(),
//       password: form.password,
//     });
//     if (error) {
//       setLoading(false);
//       const message =
//         error.status === 401 || /invalid/i.test(error.message || "")
//           ? "Incorrect email or password."
//           : error.message || "Login failed. Please try again.";
//       return toast.error(message);
//     }
//     clearTokenCache();
//     toast.success("Welcome back!");
//     // Full page redirect: the browser sends the new login cookie and skips Next.js's cached redirect.
//     window.location.assign(redirect);
//   }

//   return (
//     <AuthShell
//       title="Welcome back"
//       subtitle="Log in to manage your bookings and events."
//       footer={
//         <>
//           New to CaterPro?{" "}
//           <Link
//             href="/register"
//             className="font-semibold text-pine-700 hover:underline"
//           >
//             Create an account
//           </Link>
//         </>
//       }
//     >
//       <GoogleButton callbackURL={redirect} />
//       <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
//         <span className="h-px flex-1 bg-line" /> or log in with email{" "}
//         <span className="h-px flex-1 bg-line" />
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5" noValidate>
//         <div>
//           <label className="label" htmlFor="email">
//             Email
//           </label>
//           <input
//             id="email"
//             type="email"
//             autoComplete="email"
//             className="input"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//           />
//           {errors.email && <p className="field-error">{errors.email}</p>}
//         </div>
//         <div>
//           <label className="label" htmlFor="password">
//             Password
//           </label>
//           <div className="relative">
//             <input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               autoComplete="current-password"
//               className="input pr-11"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword((s) => !s)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint"
//               aria-label={showPassword ? "Hide password" : "Show password"}
//             >
//               {showPassword ? (
//                 <EyeOff className="h-4 w-4" />
//               ) : (
//                 <Eye className="h-4 w-4" />
//               )}
//             </button>
//           </div>
//           {errors.password && <p className="field-error">{errors.password}</p>}
//         </div>
//         <button className="btn-primary w-full py-3" disabled={loading}>
//           {loading && <Loader2 className="h-4 w-4 animate-spin" />}{" "}
//           {loading ? "Logging in..." : "Log in"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

// export default function LoginPage() {
//   return (
//     <Suspense fallback={null}>
//       <LoginForm />
//     </Suspense>
//   );
// }

// Another
"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import { authClient } from "@/lib/auth-client";
import { clearTokenCache } from "@/lib/api";

function LoginForm() {
  const params = useSearchParams();
  // Only allow redirects to pages inside our own site.
  const redirectParam = params.get("redirect");
  const redirect =
    redirectParam &&
    redirectParam.startsWith("/") &&
    !redirectParam.startsWith("//")
      ? redirectParam
      : "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.password) next.password = "Please enter your password.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: form.email.trim(),
      password: form.password,
    });
    if (error) {
      setLoading(false);
      const message =
        error.status === 401 || /invalid/i.test(error.message || "")
          ? "Incorrect email or password."
          : error.message || "Login failed. Please try again.";
      return toast.error(message);
    }
    clearTokenCache();
    toast.success("Welcome back!");
    window.location.assign(redirect);
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your bookings and events."
      footer={
        <>
          New to CaterPro?{" "}
          <Link
            href="/register"
            className="font-semibold text-pine-700 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <GoogleButton callbackURL={redirect} mode="login" />
      <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
        <span className="h-px flex-1 bg-line" /> or log in with email{" "}
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="input pr-11"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && <p className="field-error">{errors.password}</p>}
        </div>
        <button className="btn-primary w-full py-3" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}{" "}
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}