"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { ImagePlus, Loader2 } from "lucide-react";
import SafeImage from "./SafeImage";

// Paste an image URL, or upload a file (needs NEXT_PUBLIC_IMGBB_API_KEY in .env.local).
export default function ImageInput({ label, value, onChange, error, required = false }) {
  const [uploading, setUploading] = useState(false);
  const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  async function handleFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please choose an image file.");
    if (file.size > 5 * 1024 * 1024) return toast.error("Image must be smaller than 5 MB.");

    setUploading(true);
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, { method: "POST", body: form });
      const json = await res.json();
      if (!json?.data?.url) throw new Error("Upload failed");
      onChange(json.data.url);
      toast.success("Image uploaded.");
    } catch {
      toast.error("Image upload failed. You can paste an image URL instead.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      {label && (
        <label className="label">
          {label} {required && <span className="text-chili-500">*</span>}
        </label>
      )}
      <div className="flex items-start gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-pine-50">
          {value ? <SafeImage src={value} alt="Preview" className="h-full w-full object-cover" /> : <ImagePlus className="m-5 h-6 w-6 text-pine-300" />}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input type="url" className="input" placeholder="https://example.com/photo.jpg" value={value || ""} onChange={(e) => onChange(e.target.value)} />
          {imgbbKey && (
            <label className="btn-outline btn-sm cursor-pointer">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {uploading ? "Uploading..." : "Upload image"}
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
            </label>
          )}
        </div>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
