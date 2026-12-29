"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import ImageInput from "@/components/common/ImageInput";
import SafeImage from "@/components/common/SafeImage";
import { TableSkeleton } from "@/components/common/Skeleton";

const blank = { name: "", description: "", image: "" };

export default function AdminCategories() {
  const { data, loading, error, reload } = useApi("/categories");
  const [editing, setEditing] = useState(null); // null | "new" | category
  const [form, setForm] = useState(blank);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  function openForm(category) {
    setEditing(category || "new");
    setForm(category ? { name: category.name, description: category.description, image: category.image || "" } : blank);
  }

  async function save(e) {
    e.preventDefault();
    if (form.name.trim().length < 2) return toast.error("Category name is required.");
    if (form.description.trim().length < 5) return toast.error("Please add a short description.");
    setBusy(true);
    try {
      if (editing === "new") await api.post("/categories", form);
      else await api.put(`/categories/${editing._id}`, form);
      toast.success(editing === "new" ? "Category created." : "Category updated.");
      setEditing(null);
      reload();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  async function remove() {
    setBusy(true);
    try {
      await api.delete(`/categories/${deleteTarget._id}`);
      toast.success("Category deleted.");
      setDeleteTarget(null);
      reload();
    } catch (err) { toast.error(err.message); setDeleteTarget(null); } finally { setBusy(false); }
  }

  return (
    <>
      <PageHeader title="Catering categories" subtitle="Categories organise packages on the website." action={<button className="btn-primary" onClick={() => openForm()}><Plus className="h-4 w-4" /> Add category</button>} />
      {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.length === 0 ? (
        <EmptyState icon={Tags} title="No categories yet" action={<button className="btn-primary" onClick={() => openForm()}>Add the first category</button>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((c) => (
            <article key={c._id} className="card flex h-full flex-col overflow-hidden">
              <div className="h-40"><SafeImage src={c.image} alt={c.name} className="h-full w-full object-cover" /></div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-bold">{c.name}</h3>
                <p className="mt-1 flex-1 text-sm text-ink-soft">{c.description}</p>
                <p className="mt-2 text-xs text-ink-faint">{c.packageCount} public package(s)</p>
                <div className="mt-4 flex gap-2"><button className="btn-outline btn-sm flex-1" onClick={() => openForm(c)}><Pencil className="h-4 w-4" /> Edit</button><button className="btn-danger btn-sm" onClick={() => setDeleteTarget(c)} aria-label={`Delete ${c.name}`}><Trash2 className="h-4 w-4" /></button></div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing === "new" ? "Add category" : "Edit category"}>
        <form onSubmit={save} className="space-y-4">
          <div><label className="label" htmlFor="cat-name">Name</label><input id="cat-name" className="input" value={form.name} maxLength={60} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label" htmlFor="cat-desc">Description</label><textarea id="cat-desc" rows={3} className="input" maxLength={300} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <ImageInput label="Image" value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} />
          <div className="flex justify-end gap-3"><button type="button" className="btn-outline" onClick={() => setEditing(null)}>Cancel</button><button className="btn-primary" disabled={busy}>Save category</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteTarget)} danger loading={busy} title="Delete this category?" message={`"${deleteTarget?.name}" will be deleted. Categories that still have packages cannot be deleted.`} confirmText="Delete" onConfirm={remove} onCancel={() => setDeleteTarget(null)} />
    </>
  );
}
