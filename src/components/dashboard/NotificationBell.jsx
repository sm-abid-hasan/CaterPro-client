"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/utils";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ items: [], unread: 0 });
  const ref = useRef(null);

  const load = useCallback(async () => {
    try {
      setData(await api.get("/notifications"));
    } catch {
      /* ignore: the bell is optional */
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, [load]);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function markAll() {
    await api.patch("/notifications/read-all").catch(() => {});
    load();
  }

  async function openItem(item) {
    setOpen(false);
    if (!item.read) {
      await api.patch(`/notifications/${item._id}/read`).catch(() => {});
      load();
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => { setOpen((o) => !o); if (!open) load(); }} className="relative rounded-lg p-2 text-pine-800 hover:bg-pine-50" aria-label="Notifications">
        <Bell className="h-5 w-5" />
        {data.unread > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-chili-500 px-1 text-[10px] font-bold text-white">{data.unread > 9 ? "9+" : data.unread}</span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-line bg-white shadow-lift">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-bold">Notifications</p>
            {data.unread > 0 && <button onClick={markAll} className="text-xs font-semibold text-pine-700 hover:underline">Mark all read</button>}
          </div>
          <ul className="max-h-80 overflow-y-auto">
            {data.items.length === 0 && <li className="px-4 py-8 text-center text-sm text-ink-soft">You are all caught up.</li>}
            {data.items.map((item) => (
              <li key={item._id}>
                <Link href={item.link || "#"} onClick={() => openItem(item)} className={`block border-b border-line px-4 py-3 last:border-0 hover:bg-paper ${item.read ? "" : "bg-pine-50/60"}`}>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-xs text-ink-soft">{item.message}</p>
                  <p className="mt-1 text-[11px] text-ink-faint">{formatDateTime(item.createdAt)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
