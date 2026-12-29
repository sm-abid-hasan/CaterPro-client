"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";
import ImageInput from "@/components/common/ImageInput";
import { validatePassword } from "@/lib/utils";

// Personal profile + password change. Used by all three dashboards.
export default function ProfileForm() {
  const { data: session } = useSession();
  const user = session?.user;
  const [form, setForm] = useState({ name: "", image: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    if (user) setForm({ name: user.name || "", image: user.image || "", phone: user.phone || "", address: user.address || "" });
  }, [user]);

  async function saveProfile(e) {
    e.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Please enter your name.");
    if (form.phone && !/^[+\d][\d\s-]{6,19}$/.test(form.phone.trim())) return toast.error("Enter a valid phone number.");
    setSaving(true);
    const { error } = await authClient.updateUser({ name: form.name.trim(), image: form.image || null, phone: form.phone.trim(), address: form.address.trim() });
    setSaving(false);
    if (error) return toast.error(error.message || "Could not update profile.");
    toast.success("Profile updated.");
  }

  async function changePassword(e) {
    e.preventDefault();
    const problem = validatePassword(pw.next);
    if (!pw.current) return toast.error("Enter your current password.");
    if (problem) return toast.error(problem);
    if (pw.next !== pw.confirm) return toast.error("New passwords do not match.");
    setPwSaving(true);
    const { error } = await authClient.changePassword({ currentPassword: pw.current, newPassword: pw.next, revokeOtherSessions: true });
    setPwSaving(false);
    if (error) return toast.error(error.message || "Could not change password.");
    toast.success("Password changed.");
    setPw({ current: "", next: "", confirm: "" });
  }

  if (!user) return null;
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <form onSubmit={saveProfile} className="card space-y-5 p-6">
        <h2 className="text-lg font-bold">Personal information</h2>
        <ImageInput label="Profile photo" value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} />
        <div>
          <label className="label" htmlFor="p-name">Full name</label>
          <input id="p-name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label" htmlFor="p-email">Email</label>
          <input id="p-email" className="input" value={user.email} disabled />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="p-phone">Phone</label>
            <input id="p-phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="p-address">Address</label>
            <input id="p-address" className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
        </div>
        <button className="btn-primary" disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save changes</button>
      </form>

      <form onSubmit={changePassword} className="card h-fit space-y-5 p-6">
        <h2 className="text-lg font-bold">Change password</h2>
        <p className="text-sm text-ink-soft">If you signed up with Google, you do not have a password to change.</p>
        {[["current", "Current password"], ["next", "New password"], ["confirm", "Confirm new password"]].map(([key, label]) => (
          <div key={key}>
            <label className="label" htmlFor={`pw-${key}`}>{label}</label>
            <input id={`pw-${key}`} type="password" autoComplete={key === "current" ? "current-password" : "new-password"} className="input" value={pw[key]} onChange={(e) => setPw({ ...pw, [key]: e.target.value })} />
          </div>
        ))}
        <button className="btn-outline" disabled={pwSaving}>{pwSaving && <Loader2 className="h-4 w-4 animate-spin" />} Update password</button>
      </form>
    </div>
  );
}
