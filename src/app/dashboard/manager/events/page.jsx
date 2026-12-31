// Completed
// "use client";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import { CalendarDays } from "lucide-react";
// import { api, toQuery } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import { EVENT_FLOW } from "@/lib/constants";
// import { formatCurrency, formatDate } from "@/lib/utils";
// import PageHeader from "@/components/common/PageHeader";
// import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
// import EmptyState from "@/components/common/EmptyState";
// import ErrorState from "@/components/common/ErrorState";
// import Pagination from "@/components/common/Pagination";
// import Modal from "@/components/common/Modal";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import BookingDetails from "@/components/dashboard/BookingDetails";
// import { TableSkeleton } from "@/components/common/Skeleton";

// const TABS = [
//   { label: "All events", status: "Confirmed,Preparation,In Progress,Completed" },
//   { label: "Upcoming", status: "Confirmed" },
//   { label: "Ongoing", status: "Preparation,In Progress" },
//   { label: "Completed", status: "Completed" },
// ];

// export default function ManagerEvents() {
//   const [tab, setTab] = useState(0);
//   const [page, setPage] = useState(1);
//   const [view, setView] = useState(null);
//   const [advance, setAdvance] = useState(null);
//   const [busy, setBusy] = useState(false);

//   const { data, loading, error, reload } = useApi(`/bookings/manager${toQuery({ status: TABS[tab].status, page, limit: 10 })}`);
//   const nextStatus = (b) => EVENT_FLOW[EVENT_FLOW.indexOf(b.status) + 1];

//   async function openDetails(b) {
//     try { setView(await api.get(`/bookings/${b._id}`)); } catch (err) { toast.error(err.message); }
//   }

//   async function moveNext() {
//     setBusy(true);
//     try {
//       await api.patch(`/bookings/${advance._id}/progress`, { status: nextStatus(advance) });
//       toast.success(`Event moved to ${nextStatus(advance)}.`);
//       setAdvance(null);
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setBusy(false);
//     }
//   }

//   return (
//     <>
//       <PageHeader title="Confirmed events" subtitle="Update progress as you prepare and deliver each event." />
//       <div className="mb-5 flex flex-wrap gap-2" role="tablist">
//         {TABS.map((t, i) => (
//           <button key={t.label} role="tab" aria-selected={tab === i} onClick={() => { setTab(i); setPage(1); }} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === i ? "bg-pine-700 text-white" : "bg-white text-pine-700 hover:bg-pine-50 border border-line"}`}>{t.label}</button>
//         ))}
//       </div>

//       {loading ? <TableSkeleton /> : error ? <ErrorState message={error} onRetry={reload} /> : data.data.length === 0 ? (
//         <EmptyState icon={CalendarDays} title="No events here" text="Accepted bookings show up as events." />
//       ) : (
//         <>
//           <div className="table-wrap">
//             <table className="table">
//               <thead><tr><th>Customer</th><th>Package</th><th>Date &amp; place</th><th>Guests</th><th>Total</th><th>Progress</th><th>Payment</th><th>Actions</th></tr></thead>
//               <tbody>
//                 {data.data.map((b) => (
//                   <tr key={b._id}>
//                     <td><p className="font-semibold">{b.customerName}</p><p className="text-xs text-ink-soft">{b.customerPhone}</p></td>
//                     <td>{b.snapshot.packageName}</td>
//                     <td><p className="whitespace-nowrap">{formatDate(b.eventDate)}</p><p className="max-w-[170px] truncate text-xs text-ink-soft" title={b.eventLocation}>{b.eventLocation}</p></td>
//                     <td>{b.guestCount}</td>
//                     <td className="whitespace-nowrap font-semibold">{formatCurrency(b.totalAmount)}</td>
//                     <td><StatusBadge status={b.status} /></td>
//                     <td><PaymentBadge booking={b} /></td>
//                     <td>
//                       <div className="flex gap-2">
//                         <button className="btn-outline btn-sm" onClick={() => openDetails(b)}>View</button>
//                         {nextStatus(b) && <button className="btn-primary btn-sm whitespace-nowrap" onClick={() => setAdvance(b)}>Mark {nextStatus(b)}</button>}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} onChange={setPage} />
//         </>
//       )}

//       <Modal open={Boolean(view)} onClose={() => setView(null)} title="Event details" wide>{view && <BookingDetails booking={view} showCustomer />}</Modal>

//       <ConfirmDialog
//         open={Boolean(advance)}
//         loading={busy}
//         title={advance ? `Mark as ${nextStatus(advance)}?` : ""}
//         message={advance && nextStatus(advance) === "Completed" ? "This tells the customer the service is delivered and lets them pay the full amount. You cannot mark it as paid yourself." : "The customer will be notified about this progress update."}
//         confirmText="Yes, update"
//         onConfirm={moveNext}
//         onCancel={() => setAdvance(null)}
//       />
//     </>
//   );
// }

// On test
// "use client";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import { CalendarDays } from "lucide-react";
// import { api, toQuery } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import { EVENT_FLOW } from "@/lib/constants";
// import { formatCurrency, formatDate } from "@/lib/utils";
// import PageHeader from "@/components/common/PageHeader";
// import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
// import EmptyState from "@/components/common/EmptyState";
// import ErrorState from "@/components/common/ErrorState";
// import Pagination from "@/components/common/Pagination";
// import Modal from "@/components/common/Modal";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import BookingDetails from "@/components/dashboard/BookingDetails";
// import { TableSkeleton } from "@/components/common/Skeleton";

// const TABS = [
//   {
//     label: "All events",
//     status: "Confirmed,Preparation,In Progress,Completed",
//   },
//   { label: "Upcoming", status: "Confirmed" },
//   { label: "Ongoing", status: "Preparation,In Progress" },
//   { label: "Completed", status: "Completed" },
// ];

// function getTodayIso() {
//   const now = new Date();
//   const y = now.getFullYear();
//   const m = String(now.getMonth() + 1).padStart(2, "0");
//   const d = String(now.getDate()).padStart(2, "0");
//   return `${y}-${m}-${d}`;
// }

// function getEventDateIso(eventDate) {
//   if (!eventDate) return "";
//   if (typeof eventDate === "string") {
//     const match = eventDate.match(/^\d{4}-\d{2}-\d{2}/);
//     if (match) return match[0];
//   }
//   const parsed = new Date(eventDate);
//   if (Number.isNaN(parsed.getTime())) return "";
//   const y = parsed.getFullYear();
//   const m = String(parsed.getMonth() + 1).padStart(2, "0");
//   const d = String(parsed.getDate()).padStart(2, "0");
//   return `${y}-${m}-${d}`;
// }

// export default function ManagerEvents() {
//   const [tab, setTab] = useState(0);
//   const [page, setPage] = useState(1);
//   const [view, setView] = useState(null);
//   const [advance, setAdvance] = useState(null);
//   const [busy, setBusy] = useState(false);

//   const { data, loading, error, reload } = useApi(
//     `/bookings/manager${toQuery({ status: TABS[tab].status, page, limit: 10 })}`,
//   );

//   const todayIso = getTodayIso();
//   const nextStatus = (b) => EVENT_FLOW[EVENT_FLOW.indexOf(b.status) + 1];
//   const canAdvanceBooking = (b) => {
//     const next = nextStatus(b);
//     if (!next) return false;
//     if (next !== "Completed") return true;
//     const eventIso = getEventDateIso(b.eventDate);
//     return !eventIso || todayIso >= eventIso;
//   };

//   async function openDetails(b) {
//     try {
//       setView(await api.get(`/bookings/${b._id}`));
//     } catch (err) {
//       toast.error(err.message);
//     }
//   }

//   async function moveNext() {
//     if (!advance) return;
//     const next = nextStatus(advance);
//     if (!next) return;
//     if (next === "Completed" && !canAdvanceBooking(advance)) {
//       toast.error(
//         "You can mark an event as Completed on or after the event date.",
//       );
//       setAdvance(null);
//       return;
//     }

//     setBusy(true);
//     try {
//       await api.patch(`/bookings/${advance._id}/progress`, { status: next });
//       toast.success(`Event moved to ${next}.`);
//       setAdvance(null);
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setBusy(false);
//     }
//   }

//   return (
//     <>
//       <PageHeader
//         title="Confirmed events"
//         subtitle="Update progress as you prepare and deliver each event."
//       />
//       <div className="mb-5 flex flex-wrap gap-2" role="tablist">
//         {TABS.map((t, i) => (
//           <button
//             key={t.label}
//             type="button"
//             role="tab"
//             aria-selected={tab === i}
//             onClick={() => {
//               setTab(i);
//               setPage(1);
//             }}
//             className={`rounded-lg px-4 py-2 text-sm font-semibold ${
//               tab === i
//                 ? "bg-pine-700 text-white"
//                 : "border border-line bg-white text-pine-700 hover:bg-pine-50"
//             }`}
//           >
//             {t.label}
//           </button>
//         ))}
//       </div>

//       {loading ? (
//         <TableSkeleton />
//       ) : error ? (
//         <ErrorState message={error} onRetry={reload} />
//       ) : data.data.length === 0 ? (
//         <EmptyState
//           icon={CalendarDays}
//           title="No events here"
//           text="Accepted bookings show up as events."
//         />
//       ) : (
//         <>
//           <div className="table-wrap">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Customer</th>
//                   <th>Package</th>
//                   <th>Date &amp; place</th>
//                   <th>Guests</th>
//                   <th>Total</th>
//                   <th>Progress</th>
//                   <th>Payment</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.data.map((b) => {
//                   const next = nextStatus(b);
//                   const blockedByDate =
//                     next === "Completed" && !canAdvanceBooking(b);

//                   return (
//                     <tr key={b._id}>
//                       <td>
//                         <p className="font-semibold">{b.customerName}</p>
//                         <p className="text-xs text-ink-soft">
//                           {b.customerPhone}
//                         </p>
//                       </td>
//                       <td>{b.snapshot.packageName}</td>
//                       <td>
//                         <p className="whitespace-nowrap">
//                           {formatDate(b.eventDate)}
//                         </p>
//                         <p
//                           className="max-w-[170px] truncate text-xs text-ink-soft"
//                           title={b.eventLocation}
//                         >
//                           {b.eventLocation}
//                         </p>
//                       </td>
//                       <td>{b.guestCount}</td>
//                       <td className="whitespace-nowrap font-semibold">
//                         {formatCurrency(b.totalAmount)}
//                       </td>
//                       <td>
//                         <StatusBadge status={b.status} />
//                       </td>
//                       <td>
//                         <PaymentBadge booking={b} />
//                       </td>
//                       <td>
//                         <div className="flex gap-2">
//                           <button
//                             type="button"
//                             className="btn-outline btn-sm"
//                             onClick={() => openDetails(b)}
//                           >
//                             View
//                           </button>
//                           {next && (
//                             <button
//                               type="button"
//                               disabled={blockedByDate}
//                               title={
//                                 blockedByDate
//                                   ? `Available on or after ${formatDate(b.eventDate)}`
//                                   : undefined
//                               }
//                               className={`btn-primary btn-sm whitespace-nowrap ${
//                                 blockedByDate
//                                   ? "cursor-not-allowed opacity-50"
//                                   : ""
//                               }`}
//                               onClick={() => setAdvance(b)}
//                             >
//                               Mark {next}
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//           <Pagination
//             page={data.pagination.page}
//             totalPages={data.pagination.totalPages}
//             onChange={setPage}
//           />
//         </>
//       )}

//       <Modal
//         open={Boolean(view)}
//         onClose={() => setView(null)}
//         title="Event details"
//         wide
//       >
//         {view && <BookingDetails booking={view} showCustomer />}
//       </Modal>

//       <ConfirmDialog
//         open={Boolean(advance)}
//         loading={busy}
//         title={advance ? `Mark as ${nextStatus(advance)}?` : ""}
//         message={
//           advance && nextStatus(advance) === "Completed"
//             ? "This tells the customer the service is delivered and lets them pay the full amount. You cannot mark it as paid yourself."
//             : "The customer will be notified about this progress update."
//         }
//         confirmText="Yes, update"
//         onConfirm={moveNext}
//         onCancel={() => setAdvance(null)}
//       />
//     </>
//   );
// }

//another
"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { CalendarDays } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { EVENT_FLOW } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import StatusBadge, { PaymentBadge } from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import BookingDetails from "@/components/dashboard/BookingDetails";
import { TableSkeleton } from "@/components/common/Skeleton";

const TABS = [
  {
    label: "All events",
    status: "Confirmed,Preparation,In Progress,Completed",
  },
  { label: "Upcoming", status: "Confirmed" },
  { label: "Ongoing", status: "Preparation,In Progress" },
  { label: "Completed", status: "Completed" },
];

const GRACE_DAYS = 3;

// তারিখকে "YYYY-MM-DD" বানায় (Bangladesh time অনুযায়ী)
function getDhakaDate(value) {
  if (!value) return "";
  if (typeof value === "string") {
    const match = value.trim().match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) return match[1];
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return y && m && d ? `${y}-${m}-${d}` : "";
}

// কত দিন পার হয়েছে সেটা বের করে
function daysBetween(startIso, endIso) {
  const start = Date.parse(`${startIso}T00:00:00Z`);
  const end = Date.parse(`${endIso}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.floor((end - start) / (1000 * 60 * 60 * 24));
}

// বাটন কেন বন্ধ থাকবে তার সহজ মেসেজ দেয়
function getDisabledMessage(eventDate) {
  const eventIso = getDhakaDate(eventDate);
  const todayIso = getDhakaDate(new Date());
  if (!eventIso || !todayIso) return "";

  if (todayIso < eventIso) {
    return `Enable on event date (${formatDate(eventDate)})`;
  }

  if (daysBetween(eventIso, todayIso) > GRACE_DAYS) {
    return "Past due window expired. Contact admin.";
  }

  return "";
}

export default function ManagerEvents() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [advance, setAdvance] = useState(null);
  const [busy, setBusy] = useState(false);

  const { data, loading, error, reload } = useApi(
    `/bookings/manager${toQuery({ status: TABS[tab].status, page, limit: 10 })}`,
  );

  const nextStatus = (b) =>
    b ? EVENT_FLOW[EVENT_FLOW.indexOf(b.status) + 1] : undefined;
  const todayIso = getDhakaDate(new Date());

  async function openDetails(b) {
    try {
      setView(await api.get(`/bookings/${b._id}`));
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function moveNext() {
    if (!advance) return;
    const next = nextStatus(advance);
    if (!next) return;

    if (next === "Completed") {
      const lockMsg = getDisabledMessage(advance.eventDate);
      if (lockMsg) {
        toast.error(lockMsg);
        setAdvance(null);
        return;
      }
    }

    setBusy(true);
    try {
      await api.patch(`/bookings/${advance._id}/progress`, { status: next });
      toast.success(`Event moved to ${next}.`);
      setAdvance(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Confirmed events"
        subtitle="Update progress as you prepare and deliver each event."
      />

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={tab === i}
            onClick={() => {
              setTab(i);
              setPage(1);
            }}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === i
                ? "bg-pine-700 text-white"
                : "border border-line bg-white text-pine-700 hover:bg-pine-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : data.data.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No events here"
          text="Accepted bookings show up as events."
        />
      ) : (
        <>
          <div className="table-wrap overflow-visible">
            <table className="table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Package</th>
                  <th>Date &amp; place</th>
                  <th>Guests</th>
                  <th>Total</th>
                  <th>Progress</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((b) => {
                  const next = nextStatus(b);
                  const disabledMsg =
                    next === "Completed" ? getDisabledMessage(b.eventDate) : "";
                  const eventIso = getDhakaDate(b.eventDate);
                  const isPastDue =
                    b.status !== "Completed" &&
                    Boolean(eventIso) &&
                    Boolean(todayIso) &&
                    todayIso > eventIso;

                  return (
                    <tr key={b._id}>
                      <td>
                        <p className="font-semibold">{b.customerName}</p>
                        <p className="text-xs text-ink-soft">
                          {b.customerPhone}
                        </p>
                      </td>
                      <td>{b.snapshot.packageName}</td>
                      <td>
                        <p className="whitespace-nowrap">
                          {formatDate(b.eventDate)}
                        </p>
                        <p
                          className="max-w-[170px] truncate text-xs text-ink-soft"
                          title={b.eventLocation}
                        >
                          {b.eventLocation}
                        </p>
                      </td>
                      <td>{b.guestCount}</td>
                      <td className="whitespace-nowrap font-semibold">
                        {formatCurrency(b.totalAmount)}
                      </td>
                      <td>
                        <div className="flex flex-col gap-1">
                          <StatusBadge status={b.status} />
                          {isPastDue && (
                            <span className="w-fit rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                              Past due
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <PaymentBadge booking={b} />
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className="btn-outline btn-sm"
                            onClick={() => openDetails(b)}
                          >
                            View
                          </button>

                          {next && (
                            <span className="group relative inline-block">
                              <button
                                type="button"
                                disabled={Boolean(disabledMsg)}
                                className="btn-primary btn-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50"
                                onClick={() => setAdvance(b)}
                              >
                                Mark {next}
                              </button>

                              {disabledMsg && (
                                <span
                                  role="tooltip"
                                  className="pointer-events-none invisible absolute bottom-full right-0 z-30 mb-2 w-max max-w-[240px] rounded-md bg-pine-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lift transition-opacity group-hover:visible group-hover:opacity-100"
                                >
                                  {disabledMsg}
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            onChange={setPage}
          />
        </>
      )}

      <Modal
        open={Boolean(view)}
        onClose={() => setView(null)}
        title="Event details"
        wide
      >
        {view && <BookingDetails booking={view} showCustomer />}
      </Modal>

      <ConfirmDialog
        open={Boolean(advance)}
        loading={busy}
        title={advance ? `Mark as ${nextStatus(advance)}?` : ""}
        message={
          advance && nextStatus(advance) === "Completed"
            ? "This tells the customer the service is delivered and lets them pay the full amount. You cannot mark it as paid yourself."
            : "The customer will be notified about this progress update."
        }
        confirmText="Yes, update"
        onConfirm={moveNext}
        onCancel={() => setAdvance(null)}
      />
    </>
  );
}