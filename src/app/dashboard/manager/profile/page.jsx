"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import PageHeader from "@/components/common/PageHeader";
import ProfileForm from "@/components/forms/ProfileForm";
import ImageInput from "@/components/common/ImageInput";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";

export default function ManagerProfile() {
  const { data, loading, error, reload } = useApi("/profile/business");
  const [form, setForm] = useState({ businessName: "", description: "", phone: "", address: "", image: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setForm({ businessName: data.businessName || "", description: data.description || "", phone: data.phone || "", address: data.address || "", image: data.image || "" });
  }, [data]);

  async function save(e) {
    e.preventDefault();
    if (form.businessName.trim().length < 2) return toast.error("Business name is required.");
    setSaving(true);
    try {
      await api.put("/profile/business", form);
      toast.success("Business profile updated.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Business profile" subtitle="Customers see this information on your package pages." />
      <form onSubmit={save} className="card mb-8 space-y-5 p-6">
        <h2 className="text-lg font-bold">Business information</h2>
        <ImageInput label="Business image" value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} />
        <div>
          <label className="label" htmlFor="bn">Business name</label>
          <input id="bn" className="input" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
        </div>
        <div>
          <label className="label" htmlFor="bd">Description</label>
          <textarea id="bd" rows={3} className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} maxLength={1000} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label className="label" htmlFor="bp">Contact number</label><input id="bp" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div><label className="label" htmlFor="ba">Address</label><input id="ba" className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
        </div>
        <button className="btn-primary" disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save business profile</button>
      </form>
      <ProfileForm />
    </>
  );
}
