"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { MENU_CATEGORIES } from "@/lib/constants";
import ImageInput from "@/components/common/ImageInput";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";

const newItem = () => ({ key: Math.random().toString(36).slice(2), id: "", name: "", description: "", category: "Main Course", image: "" });

const empty = {
  name: "", categoryId: "", shortDescription: "", description: "", image: "", gallery: ["", "", ""],
  pricePerPerson: "", minGuests: "", additionalInfo: "", isAvailable: true, menuItems: [newItem()],
};

// Create or edit a package. Menu items are part of the package (no separate menu page).
export default function PackageForm({ packageId, backHref }) {
  const router = useRouter();
  const categories = useApi("/categories");
  const existing = useApi(packageId ? `/packages/manage/${packageId}` : null);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const p = existing.data;
    if (!p) return;
    setForm({
      name: p.name, categoryId: p.categoryId, shortDescription: p.shortDescription || "", description: p.description, image: p.image,
      gallery: [...(p.gallery || []), "", "", ""].slice(0, 3), pricePerPerson: p.pricePerPerson, minGuests: p.minGuests,
      additionalInfo: p.additionalInfo || "", isAvailable: p.isAvailable !== false,
      menuItems: p.menuItems.map((m) => ({ ...m, key: m.id })),
    });
  }, [existing.data]);

  if (categories.loading || existing.loading) return <PageLoader />;
  if (categories.error || existing.error) return <ErrorState message={categories.error || existing.error} />;

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  const setItem = (key, field, value) => setForm((f) => ({ ...f, menuItems: f.menuItems.map((m) => (m.key === key ? { ...m, [field]: value } : m)) }));

  function validate() {
    const e = {};
    if (form.name.trim().length < 3) e.name = "Package name must be at least 3 characters.";
    if (!form.categoryId) e.categoryId = "Choose a category.";
    if (form.description.trim().length < 20) e.description = "Description must be at least 20 characters.";
    if (!/^https?:\/\//i.test(form.image)) e.image = "A valid main image link is required.";
    if (!(Number(form.pricePerPerson) > 0)) e.pricePerPerson = "Enter a price greater than 0.";
    if (!(Number.isInteger(Number(form.minGuests)) && Number(form.minGuests) >= 1)) e.minGuests = "Enter a whole number of at least 1.";
    if (form.menuItems.length < 1) e.menuItems = "Add at least one menu item.";
    else if (form.menuItems.some((m) => m.name.trim().length < 2)) e.menuItems = "Every menu item needs a name.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev) {
    ev.preventDefault();
    if (!validate()) return toast.error("Please fix the highlighted fields.");
    setSaving(true);
    const payload = {
      ...form,
      pricePerPerson: Number(form.pricePerPerson),
      minGuests: Number(form.minGuests),
      gallery: form.gallery.filter(Boolean),
      menuItems: form.menuItems.map(({ key, ...item }) => item),
    };
    try {
      if (packageId) await api.put(`/packages/${packageId}`, payload);
      else await api.post("/packages", payload);
      toast.success(packageId ? "Package updated." : "Package created.");
      router.push(backHref);
    } catch (err) {
      toast.error(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      <section className="card space-y-5 p-6">
        <h2 className="text-lg font-bold">Package details</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">Package name</label>
            <input id="name" className="input" value={form.name} onChange={set("name")} maxLength={100} />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="category">Catering category</label>
            <select id="category" className="input" value={form.categoryId} onChange={set("categoryId")}>
              <option value="">Choose...</option>
              {(categories.data || []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            {errors.categoryId && <p className="field-error">{errors.categoryId}</p>}
          </div>
        </div>
        <div>
          <label className="label" htmlFor="short">Short description (shown on cards)</label>
          <input id="short" className="input" value={form.shortDescription} onChange={set("shortDescription")} maxLength={160} placeholder="Leave empty to use the start of the description" />
        </div>
        <div>
          <label className="label" htmlFor="description">Full description</label>
          <textarea id="description" rows={5} className="input" value={form.description} onChange={set("description")} maxLength={3000} />
          {errors.description && <p className="field-error">{errors.description}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="price">Price per person (BDT)</label>
            <input id="price" type="number" min="1" className="input" value={form.pricePerPerson} onChange={set("pricePerPerson")} />
            {errors.pricePerPerson && <p className="field-error">{errors.pricePerPerson}</p>}
          </div>
          <div>
            <label className="label" htmlFor="min">Minimum guests</label>
            <input id="min" type="number" min="1" className="input" value={form.minGuests} onChange={set("minGuests")} />
            {errors.minGuests && <p className="field-error">{errors.minGuests}</p>}
          </div>
          <div>
            <label className="label" htmlFor="available">Availability</label>
            <select id="available" className="input" value={String(form.isAvailable)} onChange={(e) => setForm({ ...form, isAvailable: e.target.value === "true" })}>
              <option value="true">Available for booking</option>
              <option value="false">Unavailable</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="extra">Additional information</label>
          <textarea id="extra" rows={3} className="input" value={form.additionalInfo} onChange={set("additionalInfo")} maxLength={2000} placeholder="Delivery area, staff, equipment, notice period..." />
        </div>
      </section>

      <section className="card space-y-5 p-6">
        <h2 className="text-lg font-bold">Images</h2>
        <ImageInput label="Main package image" required value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} error={errors.image} />
        <div className="grid gap-5 lg:grid-cols-3">
          {form.gallery.map((url, i) => (
            <ImageInput key={i} label={`Extra image ${i + 1} (optional)`} value={url} onChange={(v) => setForm((f) => ({ ...f, gallery: f.gallery.map((g, gi) => (gi === i ? v : g)) }))} />
          ))}
        </div>
      </section>

      <section className="card space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Included menu items ({form.menuItems.length})</h2>
          <button type="button" className="btn-outline btn-sm" onClick={() => setForm((f) => ({ ...f, menuItems: [...f.menuItems, newItem()] }))}><Plus className="h-4 w-4" /> Add item</button>
        </div>
        {errors.menuItems && <p className="field-error">{errors.menuItems}</p>}
        {form.menuItems.map((item, index) => (
          <div key={item.key} className="rounded-xl border border-line p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-pine-700">Item {index + 1}</p>
              <button type="button" className="rounded-md p-1.5 text-chili-500 hover:bg-chili-50" aria-label={`Remove item ${index + 1}`} onClick={() => setForm((f) => ({ ...f, menuItems: f.menuItems.filter((m) => m.key !== item.key) }))}><Trash2 className="h-4 w-4" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor={`n-${item.key}`}>Item name</label>
                <input id={`n-${item.key}`} className="input" value={item.name} maxLength={80} onChange={(e) => setItem(item.key, "name", e.target.value)} />
              </div>
              <div>
                <label className="label" htmlFor={`c-${item.key}`}>Food category</label>
                <select id={`c-${item.key}`} className="input" value={item.category} onChange={(e) => setItem(item.key, "category", e.target.value)}>
                  {MENU_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor={`d-${item.key}`}>Short description</label>
                <input id={`d-${item.key}`} className="input" value={item.description} maxLength={200} onChange={(e) => setItem(item.key, "description", e.target.value)} />
              </div>
              <ImageInput label="Item image (optional)" value={item.image} onChange={(url) => setItem(item.key, "image", url)} />
            </div>
          </div>
        ))}
      </section>

      <div className="flex justify-end gap-3">
        <button type="button" className="btn-outline" onClick={() => router.push(backHref)}>Cancel</button>
        <button className="btn-primary px-8" disabled={saving}>{saving && <Loader2 className="h-4 w-4 animate-spin" />} {packageId ? "Save changes" : "Create package"}</button>
      </div>
    </form>
  );
}
