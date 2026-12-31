//Corrected
// "use client";
// import { Suspense, useState } from "react";
// import Link from "next/link";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import { ChefHat, Eye, EyeOff, Loader2, User } from "lucide-react";
// import AuthShell from "@/components/auth/AuthShell";
// import GoogleButton from "@/components/auth/GoogleButton";
// import ImageInput from "@/components/common/ImageInput";
// import PartnerFields, { emptyPartnerForm, toApplicationPayload, validatePartner } from "@/components/forms/PartnerFields";
// import { authClient } from "@/lib/auth-client";
// import { api, clearTokenCache } from "@/lib/api";
// import { validatePassword } from "@/lib/utils";

// function RegisterForm() {
//   const router = useRouter();
//   const params = useSearchParams();

//   // "customer" = normal user, "manager" = wants to become a Catering Manager (needs admin approval)
//   const [accountType, setAccountType] = useState(params.get("type") === "partner" ? "manager" : "customer");
//   const [form, setForm] = useState({ name: "", email: "", phone: "", image: "", password: "", confirm: "" });
//   const [partner, setPartner] = useState(emptyPartnerForm);
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
//   const isManager = accountType === "manager";

//   function validate() {
//     const next = {};
//     if (form.name.trim().length < 2) next.name = "Please enter your full name.";
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
//     if (form.phone && !/^[+\d][\d\s-]{6,19}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
//     if (form.image && !/^https?:\/\//i.test(form.image)) next.image = "Photo must be a valid link starting with http.";
//     const passwordError = validatePassword(form.password);
//     if (passwordError) next.password = passwordError;
//     if (form.confirm !== form.password) next.confirm = "Passwords do not match.";
//     if (isManager) Object.assign(next, validatePartner(partner));
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (!validate()) return toast.error("Please fix the highlighted fields.");
//     setLoading(true);

//     // The account is ALWAYS created as a customer. The role is never sent from the browser.
//     const { error } = await authClient.signUp.email({
//       name: form.name.trim(),
//       email: form.email.trim(),
//       password: form.password,
//       image: form.image || undefined,
//       phone: form.phone.trim() || undefined,
//     });
//     if (error) {
//       setLoading(false);
//       const exists = /exist|already|taken/i.test(error.message || "") || error.status === 422;
//       return toast.error(exists ? "An account with this email already exists. Try logging in." : error.message || "Registration failed.");
//     }
//     clearTokenCache();

//     if (isManager) {
//       // Send the partner application to the admin. The user becomes a manager only after approval.
//       try {
//         await api.post("/manager-applications", toApplicationPayload(partner));
//         toast.success("Account created! Your partner application was sent to the admin for approval.", { duration: 6000 });
//       } catch (err) {
//         toast.error(`Account created, but the application was not sent: ${err.message} You can apply again from your dashboard.`, { duration: 8000 });
//       }
//       router.replace("/dashboard/customer/become-partner");
//     } else {
//       toast.success("Account created! Welcome to CaterPro.");
//       router.replace("/dashboard");
//     }
//     router.refresh();
//   }

//   const typeCard = (type, Icon, title, text) => (
//     <button
//       type="button"
//       onClick={() => setAccountType(type)}
//       aria-pressed={accountType === type}
//       className={`flex flex-1 flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition ${accountType === type ? "border-pine-700 bg-pine-50" : "border-line bg-white hover:border-pine-300"}`}
//     >
//       <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accountType === type ? "bg-pine-700 text-white" : "bg-pine-100 text-pine-700"}`}><Icon className="h-5 w-5" /></span>
//       <span className="mt-1 text-sm font-bold">{title}</span>
//       <span className="text-xs text-ink-soft">{text}</span>
//     </button>
//   );

//   return (
//     <AuthShell
//       title="Create your account"
//       subtitle={isManager ? "Apply to become a catering partner. The admin reviews every application." : "Book catering for your next event in minutes."}
//       footer={<>Already have an account? <Link href="/login" className="font-semibold text-pine-700 hover:underline">Log in</Link></>}
//     >
//       <fieldset className="mb-6">
//         <legend className="label">I want to register as</legend>
//         <div className="flex flex-col gap-3 sm:flex-row">
//           {typeCard("customer", User, "Customer", "Book catering for my events")}
//           {typeCard("manager", ChefHat, "Catering Manager", "Sell my catering packages (needs admin approval)")}
//         </div>
//       </fieldset>

//       {!isManager ? (
//         <>
//           <GoogleButton label="Sign up with Google" />
//           <div className="my-6 flex items-center gap-3 text-xs text-ink-faint"><span className="h-px flex-1 bg-line" /> or sign up with email <span className="h-px flex-1 bg-line" /></div>
//         </>
//       ) : (
//         <p className="mb-6 rounded-lg bg-paper p-3 text-xs text-ink-soft">
//           Partner applications use email and password. After you register, the admin will review your business details. You can use the customer features while you wait.
//         </p>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//         <div>
//           <label className="label" htmlFor="name">Full name</label>
//           <input id="name" autoComplete="name" className="input" value={form.name} onChange={update("name")} />
//           {errors.name && <p className="field-error">{errors.name}</p>}
//         </div>
//         <div className="grid gap-4 sm:grid-cols-2">
//           <div>
//             <label className="label" htmlFor="email">Email</label>
//             <input id="email" type="email" autoComplete="email" className="input" value={form.email} onChange={update("email")} />
//             {errors.email && <p className="field-error">{errors.email}</p>}
//           </div>
//           <div>
//             <label className="label" htmlFor="phone">Phone (optional)</label>
//             <input id="phone" type="tel" autoComplete="tel" className="input" placeholder="+8801XXXXXXXXX" value={form.phone} onChange={update("phone")} />
//             {errors.phone && <p className="field-error">{errors.phone}</p>}
//           </div>
//         </div>
//         <ImageInput label="Profile photo (optional)" value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} error={errors.image} />

//         {isManager && <PartnerFields form={partner} setForm={setPartner} errors={errors} />}

//         <div>
//           <label className="label" htmlFor="password">Password</label>
//           <div className="relative">
//             <input id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" className="input pr-11" value={form.password} onChange={update("password")} />
//             <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint" aria-label={showPassword ? "Hide password" : "Show password"}>
//               {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//             </button>
//           </div>
//           {errors.password ? <p className="field-error">{errors.password}</p> : <p className="mt-1 text-xs text-ink-faint">At least 8 characters with uppercase, lowercase and a number.</p>}
//         </div>
//         <div>
//           <label className="label" htmlFor="confirm">Confirm password</label>
//           <input id="confirm" type={showPassword ? "text" : "password"} autoComplete="new-password" className="input" value={form.confirm} onChange={update("confirm")} />
//           {errors.confirm && <p className="field-error">{errors.confirm}</p>}
//         </div>
//         <button className="btn-primary w-full py-3" disabled={loading}>
//           {loading && <Loader2 className="h-4 w-4 animate-spin" />} {loading ? "Creating account..." : isManager ? "Register and apply" : "Create account"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

// export default function RegisterPage() {
//   return (
//     <Suspense fallback={null}>
//       <RegisterForm />
//     </Suspense>
//   );
// }

//test one
// "use client";
// import { Suspense, useState } from "react";
// import Link from "next/link";
// import { useSearchParams } from "next/navigation";
// import toast from "react-hot-toast";
// import { ChefHat, Eye, EyeOff, Loader2, User } from "lucide-react";
// import AuthShell from "@/components/auth/AuthShell";
// import GoogleButton from "@/components/auth/GoogleButton";
// import ImageInput from "@/components/common/ImageInput";
// import PartnerFields, {
//   emptyPartnerForm,
//   toApplicationPayload,
//   validatePartner,
// } from "@/components/forms/PartnerFields";
// import { authClient } from "@/lib/auth-client";
// import { api, clearTokenCache } from "@/lib/api";
// import { validatePassword } from "@/lib/utils";

// function RegisterForm() {
//   const params = useSearchParams();

//   // "customer" = normal user, "manager" = wants to become a Catering Manager (needs admin approval)
//   const [accountType, setAccountType] = useState(
//     params.get("type") === "partner" ? "manager" : "customer",
//   );
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     image: "",
//     password: "",
//     confirm: "",
//   });
//   const [partner, setPartner] = useState(emptyPartnerForm);
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const update = (field) => (e) =>
//     setForm((f) => ({ ...f, [field]: e.target.value }));
//   const isManager = accountType === "manager";

//   function validate() {
//     const next = {};
//     if (form.name.trim().length < 2) next.name = "Please enter your full name.";
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
//       next.email = "Please enter a valid email address.";
//     if (form.phone && !/^[+\d][\d\s-]{6,19}$/.test(form.phone.trim()))
//       next.phone = "Enter a valid phone number.";
//     if (form.image && !/^https?:\/\//i.test(form.image))
//       next.image = "Photo must be a valid link starting with http.";
//     const passwordError = validatePassword(form.password);
//     if (passwordError) next.password = passwordError;
//     if (form.confirm !== form.password)
//       next.confirm = "Passwords do not match.";
//     if (isManager) Object.assign(next, validatePartner(partner));
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (!validate()) return toast.error("Please fix the highlighted fields.");
//     setLoading(true);

//     // The account is ALWAYS created as a customer. The role is never sent from the browser.
//     const { error } = await authClient.signUp.email({
//       name: form.name.trim(),
//       email: form.email.trim(),
//       password: form.password,
//       image: form.image || undefined,
//       phone: form.phone.trim() || undefined,
//     });
//     if (error) {
//       setLoading(false);
//       const exists =
//         /exist|already|taken/i.test(error.message || "") ||
//         error.status === 422;
//       return toast.error(
//         exists
//           ? "An account with this email already exists. Try logging in."
//           : error.message || "Registration failed.",
//       );
//     }
//     clearTokenCache();

//     if (isManager) {
//       // Send the partner application to the admin. The user becomes a manager only after approval.
//       try {
//         await api.post("/manager-applications", toApplicationPayload(partner));
//         toast.success(
//           "Account created! Your partner application was sent to the admin for approval.",
//           { duration: 6000 },
//         );
//       } catch (err) {
//         toast.error(
//           `Account created, but the application was not sent: ${err.message} You can apply again from your dashboard.`,
//           { duration: 8000 },
//         );
//       }
//       // Full page redirect: the browser sends the new login cookie and skips Next.js's cached redirect.
//       window.location.assign("/dashboard/customer/become-partner");
//     } else {
//       toast.success("Account created! Welcome to CaterPro.");
//       window.location.assign("/dashboard");
//     }
//   }

//   const typeCard = (type, Icon, title, text) => (
//     <button
//       type="button"
//       onClick={() => setAccountType(type)}
//       aria-pressed={accountType === type}
//       className={`flex flex-1 flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition ${accountType === type ? "border-pine-700 bg-pine-50" : "border-line bg-white hover:border-pine-300"}`}
//     >
//       <span
//         className={`flex h-9 w-9 items-center justify-center rounded-lg ${accountType === type ? "bg-pine-700 text-white" : "bg-pine-100 text-pine-700"}`}
//       >
//         <Icon className="h-5 w-5" />
//       </span>
//       <span className="mt-1 text-sm font-bold">{title}</span>
//       <span className="text-xs text-ink-soft">{text}</span>
//     </button>
//   );

//   return (
//     <AuthShell
//       title="Create your account"
//       subtitle={
//         isManager
//           ? "Apply to become a catering partner. The admin reviews every application."
//           : "Book catering for your next event in minutes."
//       }
//       footer={
//         <>
//           Already have an account?{" "}
//           <Link
//             href="/login"
//             className="font-semibold text-pine-700 hover:underline"
//           >
//             Log in
//           </Link>
//         </>
//       }
//     >
//       <fieldset className="mb-6">
//         <legend className="label">I want to register as</legend>
//         <div className="flex flex-col gap-3 sm:flex-row">
//           {typeCard(
//             "customer",
//             User,
//             "Customer",
//             "Book catering for my events",
//           )}
//           {typeCard(
//             "manager",
//             ChefHat,
//             "Catering Manager",
//             "Sell my catering packages (needs admin approval)",
//           )}
//         </div>
//       </fieldset>

//       {!isManager ? (
//         <>
//           <GoogleButton label="Sign up with Google" />
//           <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
//             <span className="h-px flex-1 bg-line" /> or sign up with email{" "}
//             <span className="h-px flex-1 bg-line" />
//           </div>
//         </>
//       ) : (
//         <p className="mb-6 rounded-lg bg-paper p-3 text-xs text-ink-soft">
//           Partner applications use email and password. After you register, the
//           admin will review your business details. You can use the customer
//           features while you wait.
//         </p>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//         <div>
//           <label className="label" htmlFor="name">
//             Full name
//           </label>
//           <input
//             id="name"
//             autoComplete="name"
//             className="input"
//             value={form.name}
//             onChange={update("name")}
//           />
//           {errors.name && <p className="field-error">{errors.name}</p>}
//         </div>
//         <div className="grid gap-4 sm:grid-cols-2">
//           <div>
//             <label className="label" htmlFor="email">
//               Email
//             </label>
//             <input
//               id="email"
//               type="email"
//               autoComplete="email"
//               className="input"
//               value={form.email}
//               onChange={update("email")}
//             />
//             {errors.email && <p className="field-error">{errors.email}</p>}
//           </div>
//           <div>
//             <label className="label" htmlFor="phone">
//               Phone (optional)
//             </label>
//             <input
//               id="phone"
//               type="tel"
//               autoComplete="tel"
//               className="input"
//               placeholder="+8801XXXXXXXXX"
//               value={form.phone}
//               onChange={update("phone")}
//             />
//             {errors.phone && <p className="field-error">{errors.phone}</p>}
//           </div>
//         </div>
//         <ImageInput
//           label="Profile photo (optional)"
//           value={form.image}
//           onChange={(url) => setForm((f) => ({ ...f, image: url }))}
//           error={errors.image}
//         />

//         {isManager && (
//           <PartnerFields form={partner} setForm={setPartner} errors={errors} />
//         )}

//         <div>
//           <label className="label" htmlFor="password">
//             Password
//           </label>
//           <div className="relative">
//             <input
//               id="password"
//               type={showPassword ? "text" : "password"}
//               autoComplete="new-password"
//               className="input pr-11"
//               value={form.password}
//               onChange={update("password")}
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
//           {errors.password ? (
//             <p className="field-error">{errors.password}</p>
//           ) : (
//             <p className="mt-1 text-xs text-ink-faint">
//               At least 8 characters with uppercase, lowercase and a number.
//             </p>
//           )}
//         </div>
//         <div>
//           <label className="label" htmlFor="confirm">
//             Confirm password
//           </label>
//           <input
//             id="confirm"
//             type={showPassword ? "text" : "password"}
//             autoComplete="new-password"
//             className="input"
//             value={form.confirm}
//             onChange={update("confirm")}
//           />
//           {errors.confirm && <p className="field-error">{errors.confirm}</p>}
//         </div>
//         <button className="btn-primary w-full py-3" disabled={loading}>
//           {loading && <Loader2 className="h-4 w-4 animate-spin" />}{" "}
//           {loading
//             ? "Creating account..."
//             : isManager
//               ? "Register and apply"
//               : "Create account"}
//         </button>
//       </form>
//     </AuthShell>
//   );
// }

// export default function RegisterPage() {
//   return (
//     <Suspense fallback={null}>
//       <RegisterForm />
//     </Suspense>
//   );
// }

// another
"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { ChefHat, Eye, EyeOff, Loader2, User } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import GoogleButton from "@/components/auth/GoogleButton";
import ImageInput from "@/components/common/ImageInput";
import PartnerFields, {
  emptyPartnerForm,
  toApplicationPayload,
  validatePartner,
} from "@/components/forms/PartnerFields";
import { authClient } from "@/lib/auth-client";
import { api, clearTokenCache } from "@/lib/api";
import { validatePassword } from "@/lib/utils";

function RegisterForm() {
  const params = useSearchParams();

  // "customer" = normal user, "manager" = wants to become a Catering Manager (needs admin approval)
  const [accountType, setAccountType] = useState(
    params.get("type") === "partner" ? "manager" : "customer",
  );
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    image: "",
    password: "",
    confirm: "",
  });
  const [partner, setPartner] = useState(emptyPartnerForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));
  const isManager = accountType === "manager";

  function validate() {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (form.phone && !/^[+\d][\d\s-]{6,19}$/.test(form.phone.trim()))
      next.phone = "Enter a valid phone number.";
    if (form.image && !/^https?:\/\//i.test(form.image))
      next.image = "Photo must be a valid link starting with http.";
    const passwordError = validatePassword(form.password);
    if (passwordError) next.password = passwordError;
    if (form.confirm !== form.password)
      next.confirm = "Passwords do not match.";
    if (isManager) Object.assign(next, validatePartner(partner));
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return toast.error("Please fix the highlighted fields.");
    setLoading(true);

    // The account is ALWAYS created as a customer. The role is never sent from the browser.
    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      image: form.image || undefined,
      phone: form.phone.trim() || undefined,
    });
    if (error) {
      setLoading(false);
      const exists =
        /exist|already|taken/i.test(error.message || "") ||
        error.status === 422;
      return toast.error(
        exists
          ? "An account with this email already exists. Try logging in."
          : error.message || "Registration failed.",
      );
    }
    clearTokenCache();

    if (isManager) {
      // Send the partner application to the admin. The user becomes a manager only after approval.
      try {
        await api.post("/manager-applications", toApplicationPayload(partner));
        toast.success(
          "Account created! Your partner application was sent to the admin for approval.",
          { duration: 6000 },
        );
      } catch (err) {
        toast.error(
          `Account created, but the application was not sent: ${err.message} You can apply again from your dashboard.`,
          { duration: 8000 },
        );
      }
      window.location.assign("/dashboard/customer/become-partner");
    } else {
      toast.success("Account created! Welcome to CaterPro.");
      window.location.assign("/dashboard");
    }
  }

  const typeCard = (type, Icon, title, text) => (
    <button
      type="button"
      onClick={() => setAccountType(type)}
      aria-pressed={accountType === type}
      className={`flex flex-1 flex-col items-start gap-1 rounded-xl border-2 p-4 text-left transition ${
        accountType === type
          ? "border-pine-700 bg-pine-50"
          : "border-line bg-white hover:border-pine-300"
      }`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
          accountType === type
            ? "bg-pine-700 text-white"
            : "bg-pine-100 text-pine-700"
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="mt-1 text-sm font-bold">{title}</span>
      <span className="text-xs text-ink-soft">{text}</span>
    </button>
  );

  return (
    <AuthShell
      title="Create your account"
      subtitle={
        isManager
          ? "Apply to become a catering partner. The admin reviews every application."
          : "Book catering for your next event in minutes."
      }
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-pine-700 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <fieldset className="mb-6">
        <legend className="label">I want to register as</legend>
        <div className="flex flex-col gap-3 sm:flex-row">
          {typeCard(
            "customer",
            User,
            "Customer",
            "Book catering for my events",
          )}
          {typeCard(
            "manager",
            ChefHat,
            "Catering Manager",
            "Sell my catering packages (needs admin approval)",
          )}
        </div>
      </fieldset>

      {!isManager ? (
        <>
          <GoogleButton label="Sign up with Google" mode="signup" />
          <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px flex-1 bg-line" /> or sign up with email{" "}
            <span className="h-px flex-1 bg-line" />
          </div>
        </>
      ) : (
        <p className="mb-6 rounded-lg bg-paper p-3 text-xs text-ink-soft">
          Partner applications use email and password. After you register, the
          admin will review your business details. You can use the customer
          features while you wait.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label className="label" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            autoComplete="name"
            className="input"
            value={form.name}
            onChange={update("name")}
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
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
              onChange={update("email")}
            />
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>
          <div>
            <label className="label" htmlFor="phone">
              Phone (optional)
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              className="input"
              placeholder="+8801XXXXXXXXX"
              value={form.phone}
              onChange={update("phone")}
            />
            {errors.phone && <p className="field-error">{errors.phone}</p>}
          </div>
        </div>
        <ImageInput
          label="Profile photo (optional)"
          value={form.image}
          onChange={(url) => setForm((f) => ({ ...f, image: url }))}
          error={errors.image}
        />

        {isManager && (
          <PartnerFields form={partner} setForm={setPartner} errors={errors} />
        )}

        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className="input pr-11"
              value={form.password}
              onChange={update("password")}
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
          {errors.password ? (
            <p className="field-error">{errors.password}</p>
          ) : (
            <p className="mt-1 text-xs text-ink-faint">
              At least 8 characters with uppercase, lowercase and a number.
            </p>
          )}
        </div>
        <div>
          <label className="label" htmlFor="confirm">
            Confirm password
          </label>
          <input
            id="confirm"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            className="input"
            value={form.confirm}
            onChange={update("confirm")}
          />
          {errors.confirm && <p className="field-error">{errors.confirm}</p>}
        </div>
        <button className="btn-primary w-full py-3" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}{" "}
          {loading
            ? "Creating account..."
            : isManager
              ? "Register and apply"
              : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}