// "use client";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { Mail, MailOpen, Trash2 } from "lucide-react";
// import { api, toQuery } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import { formatDateTime } from "@/lib/utils";
// import PageHeader from "@/components/common/PageHeader";
// import EmptyState from "@/components/common/EmptyState";
// import ErrorState from "@/components/common/ErrorState";
// import Pagination from "@/components/common/Pagination";
// import Modal from "@/components/common/Modal";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import { TableSkeleton } from "@/components/common/Skeleton";

// const TABS = [
//   { key: "", label: "All" },
//   { key: "unread", label: "Unread" },
//   { key: "read", label: "Read" },
// ];

// export default function AdminMessages() {
//   const [status, setStatus] = useState("");
//   const [search, setSearch] = useState("");
//   const [debounced, setDebounced] = useState("");
//   const [page, setPage] = useState(1);
//   const [view, setView] = useState(null);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => {
//       setDebounced(search);
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(t);
//   }, [search]);
//   const { data, loading, error, reload } = useApi(
//     `/admin/messages${toQuery({ status, search: debounced, page, limit: 10 })}`,
//   );

//   // Opening a message also marks it as read.
//   async function openMessage(m) {
//     setView(m);
//     if (m.read !== true) {
//       try {
//         await api.patch(`/admin/messages/${m._id}/read`, { read: true });
//         reload();
//       } catch {
//         /* not important */
//       }
//     }
//   }

//   async function toggleRead(m) {
//     try {
//       await api.patch(`/admin/messages/${m._id}/read`, {
//         read: m.read !== true,
//       });
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     }
//   }

//   async function remove() {
//     setBusy(true);
//     try {
//       await api.delete(`/admin/messages/${deleteTarget._id}`);
//       toast.success("Message deleted.");
//       setDeleteTarget(null);
//       setView(null);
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
//         title="Contact messages"
//         subtitle={
//           data
//             ? `${data.unread} unread message${data.unread === 1 ? "" : "s"}`
//             : "Messages sent from the Contact page."
//         }
//       />

//       <div className="mb-5 flex flex-wrap gap-2" role="tablist">
//         {TABS.map((t) => (
//           <button
//             key={t.label}
//             role="tab"
//             aria-selected={status === t.key}
//             onClick={() => {
//               setStatus(t.key);
//               setPage(1);
//             }}
//             className={`rounded-lg border px-4 py-2 text-sm font-semibold ${status === t.key ? "border-pine-700 bg-pine-700 text-white" : "border-line bg-white text-pine-700 hover:bg-pine-50"}`}
//           >
//             {t.label}
//           </button>
//         ))}
//       </div>
//       <div className="card mb-5 p-4 sm:w-96">
//         <label className="label" htmlFor="ms">
//           Search messages
//         </label>
//         <input
//           id="ms"
//           className="input"
//           placeholder="Name, email, subject or text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {loading && !data ? (
//         <TableSkeleton />
//       ) : error ? (
//         <ErrorState message={error} onRetry={reload} />
//       ) : data.data.length === 0 ? (
//         <EmptyState
//           icon={Mail}
//           title="No messages found"
//           text="Messages from the Contact page will appear here."
//         />
//       ) : (
//         <>
//           <div className="table-wrap">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>From</th>
//                   <th>Subject</th>
//                   <th>Message</th>
//                   <th>Received</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.data.map((m) => (
//                   <tr
//                     key={m._id}
//                     className={m.read === true ? "" : "bg-pine-50/60"}
//                   >
//                     <td>
//                       <p
//                         className={
//                           m.read === true ? "font-medium" : "font-bold"
//                         }
//                       >
//                         {m.read !== true && (
//                           <span
//                             className="mr-2 inline-block h-2 w-2 rounded-full bg-chili-500 align-middle"
//                             aria-label="Unread"
//                           />
//                         )}
//                         {m.name}
//                       </p>
//                       <p className="text-xs text-ink-soft">{m.email}</p>
//                     </td>
//                     <td className="max-w-[160px] truncate">
//                       {m.subject || "-"}
//                     </td>
//                     <td
//                       className="max-w-[260px] truncate text-ink-soft"
//                       title={m.message}
//                     >
//                       {m.message}
//                     </td>
//                     <td className="whitespace-nowrap">
//                       {formatDateTime(m.createdAt)}
//                     </td>
//                     <td>
//                       <div className="flex gap-2">
//                         <button
//                           className="btn-outline btn-sm"
//                           onClick={() => openMessage(m)}
//                         >
//                           Read
//                         </button>
//                         <button
//                           className="btn-outline btn-sm"
//                           onClick={() => toggleRead(m)}
//                           aria-label={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                           title={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                         >
//                           {m.read === true ? (
//                             <Mail className="h-4 w-4" />
//                           ) : (
//                             <MailOpen className="h-4 w-4" />
//                           )}
//                         </button>
//                         <button
//                           className="btn-danger btn-sm"
//                           onClick={() => setDeleteTarget(m)}
//                           aria-label="Delete message"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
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
//         title={view?.subject || "Message"}
//       >
//         {view && (
//           <div className="space-y-4 text-sm">
//             <div className="rounded-lg bg-paper p-3">
//               <p className="font-semibold">{view.name}</p>
//               <a
//                 className="text-pine-700 hover:underline"
//                 href={`mailto:${view.email}`}
//               >
//                 {view.email}
//               </a>
//               <p className="mt-1 text-xs text-ink-faint">
//                 {formatDateTime(view.createdAt)}
//               </p>
//             </div>
//             <p className="whitespace-pre-line leading-relaxed text-ink-soft">
//               {view.message}
//             </p>
//             <div className="flex justify-end gap-3 border-t border-line pt-4">
//               <button
//                 className="btn-danger"
//                 onClick={() => setDeleteTarget(view)}
//               >
//                 Delete
//               </button>
//               <a
//                 className="btn-primary"
//                 href={`mailto:${view.email}?subject=${encodeURIComponent(`Re: ${view.subject || "Your message to CaterPro"}`)}`}
//               >
//                 Reply by email
//               </a>
//             </div>
//           </div>
//         )}
//       </Modal>

//       <ConfirmDialog
//         open={Boolean(deleteTarget)}
//         danger
//         loading={busy}
//         title="Delete this message?"
//         message="This message will be permanently deleted."
//         confirmText="Delete"
//         onConfirm={remove}
//         onCancel={() => setDeleteTarget(null)}
//       />
//     </>
//   );
// }

//corrected
// "use client";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { Loader2, Mail, MailOpen, Send, Trash2 } from "lucide-react";
// import { api, toQuery } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import { formatDateTime } from "@/lib/utils";
// import PageHeader from "@/components/common/PageHeader";
// import EmptyState from "@/components/common/EmptyState";
// import ErrorState from "@/components/common/ErrorState";
// import Pagination from "@/components/common/Pagination";
// import Modal from "@/components/common/Modal";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import { TableSkeleton } from "@/components/common/Skeleton";

// const TABS = [
//   { key: "", label: "All" },
//   { key: "unread", label: "Unread" },
//   { key: "read", label: "Read" },
// ];

// export default function AdminMessages() {
//   const [status, setStatus] = useState("");
//   const [search, setSearch] = useState("");
//   const [debounced, setDebounced] = useState("");
//   const [page, setPage] = useState(1);
//   const [view, setView] = useState(null);
//   const [reply, setReply] = useState("");
//   const [sending, setSending] = useState(false);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => {
//       setDebounced(search);
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(t);
//   }, [search]);
//   const { data, loading, error, reload } = useApi(
//     `/admin/messages${toQuery({ status, search: debounced, page, limit: 10 })}`,
//   );

//   // Opening a message also marks it as read.
//   async function openMessage(m) {
//     setView(m);
//     setReply("");
//     if (m.read !== true) {
//       try {
//         await api.patch(`/admin/messages/${m._id}/read`, { read: true });
//         reload();
//       } catch {
//         /* not important */
//       }
//     }
//   }

//   async function toggleRead(m) {
//     try {
//       await api.patch(`/admin/messages/${m._id}/read`, {
//         read: m.read !== true,
//       });
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     }
//   }

//   // Sends the reply to the visitor's email address.
//   async function sendReply(e) {
//     e.preventDefault();
//     if (reply.trim().length < 2)
//       return toast.error("Please write your reply first.");
//     setSending(true);
//     try {
//       const res = await api.post(`/admin/messages/${view._id}/reply`, {
//         reply,
//       });
//       toast.success(res.message);
//       setView(res.item);
//       setReply("");
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setSending(false);
//     }
//   }

//   async function remove() {
//     setBusy(true);
//     try {
//       await api.delete(`/admin/messages/${deleteTarget._id}`);
//       toast.success("Message deleted.");
//       setDeleteTarget(null);
//       setView(null);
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
//         title="Contact messages"
//         subtitle={
//           data
//             ? `${data.unread} unread message${data.unread === 1 ? "" : "s"}`
//             : "Messages sent from the Contact page."
//         }
//       />

//       <div className="mb-5 flex flex-wrap gap-2" role="tablist">
//         {TABS.map((t) => (
//           <button
//             key={t.label}
//             role="tab"
//             aria-selected={status === t.key}
//             onClick={() => {
//               setStatus(t.key);
//               setPage(1);
//             }}
//             className={`rounded-lg border px-4 py-2 text-sm font-semibold ${status === t.key ? "border-pine-700 bg-pine-700 text-white" : "border-line bg-white text-pine-700 hover:bg-pine-50"}`}
//           >
//             {t.label}
//           </button>
//         ))}
//       </div>
//       <div className="card mb-5 p-4 sm:w-96">
//         <label className="label" htmlFor="ms">
//           Search messages
//         </label>
//         <input
//           id="ms"
//           className="input"
//           placeholder="Name, email, subject or text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {loading && !data ? (
//         <TableSkeleton />
//       ) : error ? (
//         <ErrorState message={error} onRetry={reload} />
//       ) : data.data.length === 0 ? (
//         <EmptyState
//           icon={Mail}
//           title="No messages found"
//           text="Messages from the Contact page will appear here."
//         />
//       ) : (
//         <>
//           <div className="table-wrap">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>From</th>
//                   <th>Subject</th>
//                   <th>Message</th>
//                   <th>Received</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.data.map((m) => (
//                   <tr
//                     key={m._id}
//                     className={m.read === true ? "" : "bg-pine-50/60"}
//                   >
//                     <td>
//                       <p
//                         className={
//                           m.read === true ? "font-medium" : "font-bold"
//                         }
//                       >
//                         {m.read !== true && (
//                           <span
//                             className="mr-2 inline-block h-2 w-2 rounded-full bg-chili-500 align-middle"
//                             aria-label="Unread"
//                           />
//                         )}
//                         {m.name}
//                       </p>
//                       <p className="text-xs text-ink-soft">{m.email}</p>
//                       {m.repliedAt && (
//                         <span className="badge mt-1 bg-emerald-100 text-emerald-800">
//                           Replied
//                         </span>
//                       )}
//                     </td>
//                     <td className="max-w-[160px] truncate">
//                       {m.subject || "-"}
//                     </td>
//                     <td
//                       className="max-w-[260px] truncate text-ink-soft"
//                       title={m.message}
//                     >
//                       {m.message}
//                     </td>
//                     <td className="whitespace-nowrap">
//                       {formatDateTime(m.createdAt)}
//                     </td>
//                     <td>
//                       <div className="flex gap-2">
//                         <button
//                           className="btn-outline btn-sm"
//                           onClick={() => openMessage(m)}
//                         >
//                           Read
//                         </button>
//                         <button
//                           className="btn-outline btn-sm"
//                           onClick={() => toggleRead(m)}
//                           aria-label={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                           title={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                         >
//                           {m.read === true ? (
//                             <Mail className="h-4 w-4" />
//                           ) : (
//                             <MailOpen className="h-4 w-4" />
//                           )}
//                         </button>
//                         <button
//                           className="btn-danger btn-sm"
//                           onClick={() => setDeleteTarget(m)}
//                           aria-label="Delete message"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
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
//         title={view?.subject || "Message"}
//         wide
//       >
//         {view && (
//           <div className="space-y-4 text-sm">
//             <div className="rounded-lg bg-paper p-3">
//               <p className="font-semibold">{view.name}</p>
//               <a
//                 className="text-pine-700 hover:underline"
//                 href={`mailto:${view.email}`}
//               >
//                 {view.email}
//               </a>
//               <p className="mt-1 text-xs text-ink-faint">
//                 {formatDateTime(view.createdAt)}
//               </p>
//             </div>
//             <p className="whitespace-pre-line leading-relaxed text-ink-soft">
//               {view.message}
//             </p>

//             {(view.replies || []).length > 0 && (
//               <div className="space-y-3 border-t border-line pt-4">
//                 <p className="font-bold">Your replies</p>
//                 {view.replies.map((r, i) => (
//                   <div
//                     key={i}
//                     className="rounded-lg border border-emerald-200 bg-emerald-50 p-3"
//                   >
//                     <p className="whitespace-pre-line text-ink">{r.text}</p>
//                     <p className="mt-2 text-xs text-ink-faint">
//                       Sent by {r.by} on {formatDateTime(r.at)}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <form
//               onSubmit={sendReply}
//               className="space-y-3 border-t border-line pt-4"
//             >
//               <label className="label" htmlFor="reply">
//                 Reply to {view.name} (sent to {view.email})
//               </label>
//               <textarea
//                 id="reply"
//                 rows={5}
//                 className="input"
//                 maxLength={3000}
//                 placeholder="Write your reply here..."
//                 value={reply}
//                 onChange={(e) => setReply(e.target.value)}
//               />
//               <div className="flex flex-wrap justify-between gap-3">
//                 <button
//                   type="button"
//                   className="btn-danger"
//                   onClick={() => setDeleteTarget(view)}
//                 >
//                   Delete
//                 </button>
//                 <button
//                   className="btn-primary"
//                   disabled={sending || reply.trim().length < 2}
//                 >
//                   {sending ? (
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   ) : (
//                     <Send className="h-4 w-4" />
//                   )}
//                   {sending ? "Sending..." : "Send reply"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}
//       </Modal>

//       <ConfirmDialog
//         open={Boolean(deleteTarget)}
//         danger
//         loading={busy}
//         title="Delete this message?"
//         message="This message will be permanently deleted."
//         confirmText="Delete"
//         onConfirm={remove}
//         onCancel={() => setDeleteTarget(null)}
//       />
//     </>
//   );
// }

//test one
// "use client";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { Loader2, Mail, MailOpen, Send, Trash2 } from "lucide-react";
// import { api, toQuery } from "@/lib/api";
// import { useApi } from "@/lib/useApi";
// import { formatDateTime } from "@/lib/utils";
// import PageHeader from "@/components/common/PageHeader";
// import EmptyState from "@/components/common/EmptyState";
// import ErrorState from "@/components/common/ErrorState";
// import Pagination from "@/components/common/Pagination";
// import Modal from "@/components/common/Modal";
// import ConfirmDialog from "@/components/common/ConfirmDialog";
// import { TableSkeleton } from "@/components/common/Skeleton";

// const TABS = [
//   { key: "", label: "All" },
//   { key: "unread", label: "Unread" },
//   { key: "read", label: "Read" },
// ];

// export default function AdminMessages() {
//   const [status, setStatus] = useState("");
//   const [search, setSearch] = useState("");
//   const [debounced, setDebounced] = useState("");
//   const [page, setPage] = useState(1);
//   const [view, setView] = useState(null);
//   const [reply, setReply] = useState("");
//   const [sending, setSending] = useState(false);
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [busy, setBusy] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => {
//       setDebounced(search);
//       setPage(1);
//     }, 400);
//     return () => clearTimeout(t);
//   }, [search]);

//   const { data, loading, error, reload } = useApi(
//     `/admin/messages${toQuery({ status, search: debounced, page, limit: 10 })}`,
//   );

//   // Opening a message also marks it as read.
//   async function openMessage(m) {
//     setView(m);
//     setReply("");
//     if (m.read !== true) {
//       try {
//         await api.patch(`/admin/messages/${m._id}/read`, { read: true });
//         reload();
//       } catch {
//         /* not important */
//       }
//     }
//   }

//   function closeModal() {
//     setView(null);
//     setReply("");
//   }

//   async function toggleRead(m) {
//     try {
//       await api.patch(`/admin/messages/${m._id}/read`, {
//         read: m.read !== true,
//       });
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     }
//   }

//   // Sends the reply and saves it in the message thread for customer visibility.
//   async function sendReply(e) {
//     e.preventDefault();
//     if (!view?._id) return;
//     const trimmed = reply.trim();
//     if (trimmed.length < 2) {
//       return toast.error("Please write your reply first.");
//     }
//     setSending(true);
//     try {
//       const res = await api.post(`/admin/messages/${view._id}/reply`, {
//         reply: trimmed,
//       });
//       toast.success(res?.message || "Reply sent.");
//       if (res?.item) {
//         setView(res.item);
//       } else {
//         setView((prev) =>
//           prev
//             ? {
//                 ...prev,
//                 read: true,
//                 repliedAt: new Date().toISOString(),
//                 replies: [
//                   ...(prev.replies || []),
//                   {
//                     text: trimmed,
//                     by: "Admin",
//                     at: new Date().toISOString(),
//                   },
//                 ],
//               }
//             : null,
//         );
//       }
//       setReply("");
//       reload();
//     } catch (err) {
//       toast.error(err.message);
//     } finally {
//       setSending(false);
//     }
//   }

//   async function remove() {
//     if (!deleteTarget?._id) return;
//     setBusy(true);
//     try {
//       await api.delete(`/admin/messages/${deleteTarget._id}`);
//       toast.success("Message deleted.");
//       const deletedId = deleteTarget._id;
//       setDeleteTarget(null);
//       if (view?._id === deletedId) {
//         setView(null);
//         setReply("");
//       }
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
//         title="Contact messages"
//         subtitle={
//           data
//             ? `${data.unread} unread message${data.unread === 1 ? "" : "s"}`
//             : "Messages sent from the Contact page."
//         }
//       />

//       <div className="mb-5 flex flex-wrap gap-2" role="tablist">
//         {TABS.map((t) => (
//           <button
//             key={t.label}
//             role="tab"
//             aria-selected={status === t.key}
//             onClick={() => {
//               setStatus(t.key);
//               setPage(1);
//             }}
//             className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
//               status === t.key
//                 ? "border-pine-700 bg-pine-700 text-white"
//                 : "border-line bg-white text-pine-700 hover:bg-pine-50"
//             }`}
//           >
//             {t.label}
//           </button>
//         ))}
//       </div>

//       <div className="card mb-5 p-4 sm:w-96">
//         <label className="label" htmlFor="ms">
//           Search messages
//         </label>
//         <input
//           id="ms"
//           className="input"
//           placeholder="Name, email, subject or text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {loading && !data ? (
//         <TableSkeleton />
//       ) : error ? (
//         <ErrorState message={error} onRetry={reload} />
//       ) : data.data.length === 0 ? (
//         <EmptyState
//           icon={Mail}
//           title="No messages found"
//           text="Messages from the Contact page will appear here."
//         />
//       ) : (
//         <>
//           <div className="table-wrap">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>From</th>
//                   <th>Subject</th>
//                   <th>Message</th>
//                   <th>Received</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.data.map((m) => (
//                   <tr
//                     key={m._id}
//                     className={m.read === true ? "" : "bg-pine-50/60"}
//                   >
//                     <td>
//                       <p className={m.read === true ? "font-medium" : "font-bold"}>
//                         {m.read !== true && (
//                           <span
//                             className="mr-2 inline-block h-2 w-2 rounded-full bg-chili-500 align-middle"
//                             aria-label="Unread"
//                           />
//                         )}
//                         {m.name}
//                       </p>
//                       <p className="text-xs text-ink-soft">{m.email}</p>
//                       {m.repliedAt && (
//                         <span className="badge mt-1 bg-emerald-100 text-emerald-800">
//                           Replied
//                         </span>
//                       )}
//                     </td>
//                     <td className="max-w-[160px] truncate">{m.subject || "-"}</td>
//                     <td
//                       className="max-w-[260px] truncate text-ink-soft"
//                       title={m.message}
//                     >
//                       {m.message}
//                     </td>
//                     <td className="whitespace-nowrap">
//                       {formatDateTime(m.createdAt)}
//                     </td>
//                     <td>
//                       <div className="flex gap-2">
//                         <button
//                           type="button"
//                           className="btn-outline btn-sm"
//                           onClick={() => openMessage(m)}
//                         >
//                           Read
//                         </button>
//                         <button
//                           type="button"
//                           className="btn-outline btn-sm"
//                           onClick={() => toggleRead(m)}
//                           aria-label={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                           title={
//                             m.read === true ? "Mark as unread" : "Mark as read"
//                           }
//                         >
//                           {m.read === true ? (
//                             <Mail className="h-4 w-4" />
//                           ) : (
//                             <MailOpen className="h-4 w-4" />
//                           )}
//                         </button>
//                         <button
//                           type="button"
//                           className="btn-danger btn-sm"
//                           onClick={() => setDeleteTarget(m)}
//                           aria-label="Delete message"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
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
//         onClose={closeModal}
//         title={view?.subject || "Message"}
//         wide
//       >
//         {view && (
//           <div className="space-y-4 text-sm">
//             <div className="rounded-lg bg-paper p-3">
//               <p className="font-semibold">{view.name}</p>
//               <a
//                 className="text-pine-700 hover:underline"
//                 href={`mailto:${view.email}`}
//               >
//                 {view.email}
//               </a>
//               <p className="mt-1 text-xs text-ink-faint">
//                 {formatDateTime(view.createdAt)}
//               </p>
//             </div>
//             <p className="whitespace-pre-line leading-relaxed text-ink-soft">
//               {view.message}
//             </p>

//             {(view.replies || []).length > 0 && (
//               <div className="space-y-3 border-t border-line pt-4">
//                 <p className="font-bold">Your replies</p>
//                 {view.replies.map((r, i) => (
//                   <div
//                     key={i}
//                     className="rounded-lg border border-emerald-200 bg-emerald-50 p-3"
//                   >
//                     <p className="whitespace-pre-line text-ink">{r.text}</p>
//                     <p className="mt-2 text-xs text-ink-faint">
//                       Sent by {r.by} on {formatDateTime(r.at)}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             )}

//             <form
//               onSubmit={sendReply}
//               className="space-y-3 border-t border-line pt-4"
//             >
//               <label className="label" htmlFor="reply">
//                 Reply to {view.name} (sent to {view.email})
//               </label>
//               <textarea
//                 id="reply"
//                 rows={5}
//                 className="input"
//                 maxLength={3000}
//                 placeholder="Write your reply here..."
//                 value={reply}
//                 onChange={(e) => setReply(e.target.value)}
//               />
//               <div className="flex flex-wrap justify-between gap-3">
//                 <button
//                   type="button"
//                   className="btn-danger"
//                   disabled={busy || sending}
//                   onClick={() => setDeleteTarget(view)}
//                 >
//                   Delete
//                 </button>
//                 <button
//                   type="submit"
//                   className="btn-primary"
//                   disabled={sending || reply.trim().length < 2}
//                 >
//                   {sending ? (
//                     <Loader2 className="h-4 w-4 animate-spin" />
//                   ) : (
//                     <Send className="h-4 w-4" />
//                   )}
//                   {sending ? "Sending..." : "Send reply"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}
//       </Modal>

//       <ConfirmDialog
//         open={Boolean(deleteTarget)}
//         danger
//         loading={busy}
//         title="Delete this message?"
//         message="This message will be permanently deleted."
//         confirmText="Delete"
//         onConfirm={remove}
//         onCancel={() => setDeleteTarget(null)}
//       />
//     </>
//   );
// }

//test v
"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Mail, MailOpen, Send, Trash2 } from "lucide-react";
import { api, toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatDateTime } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { TableSkeleton } from "@/components/common/Skeleton";

const TABS = [
  { key: "", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "read", label: "Read" },
];

function emitMessagesUpdated(unread) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("messages:updated", {
      detail: typeof unread === "number" ? { unread } : undefined,
    }),
  );
}

export default function AdminMessages() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const { data, loading, error, reload } = useApi(
    `/admin/messages${toQuery({ status, search: debounced, page, limit: 10 })}`,
  );

  useEffect(() => {
    if (typeof data?.unread === "number") {
      emitMessagesUpdated(data.unread);
    }
  }, [data?.unread]);

  async function openMessage(m) {
    const wasUnread = m.read !== true;
    setView(wasUnread ? { ...m, read: true } : m);
    setReply("");
    if (wasUnread) {
      try {
        await api.patch(`/admin/messages/${m._id}/read`, { read: true });
        const fresh = await reload();
        emitMessagesUpdated(fresh?.unread);
      } catch {
        /* not important */
      }
    }
  }

  function closeModal() {
    setView(null);
    setReply("");
  }

  async function toggleRead(m) {
    const nextRead = m.read !== true;
    try {
      await api.patch(`/admin/messages/${m._id}/read`, { read: nextRead });
      if (view?._id === m._id) {
        setView((prev) => (prev ? { ...prev, read: nextRead } : null));
      }
      const fresh = await reload();
      emitMessagesUpdated(fresh?.unread);
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function sendReply(e) {
    e.preventDefault();
    if (!view?._id) return;
    const trimmed = reply.trim();
    if (trimmed.length < 2) {
      return toast.error("Please write your reply first.");
    }
    setSending(true);
    try {
      const res = await api.post(`/admin/messages/${view._id}/reply`, {
        reply: trimmed,
      });
      toast.success(res?.message || "Reply sent.");
      if (res?.item) {
        setView(res.item);
      } else {
        setView((prev) =>
          prev
            ? {
                ...prev,
                read: true,
                repliedAt: new Date().toISOString(),
                replies: [
                  ...(prev.replies || []),
                  {
                    text: trimmed,
                    by: "Admin",
                    at: new Date().toISOString(),
                  },
                ],
              }
            : null,
        );
      }
      setReply("");
      const fresh = await reload();
      emitMessagesUpdated(fresh?.unread);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  }

  async function remove() {
    if (!deleteTarget?._id) return;
    setBusy(true);
    try {
      await api.delete(`/admin/messages/${deleteTarget._id}`);
      toast.success("Message deleted.");
      const deletedId = deleteTarget._id;
      setDeleteTarget(null);
      if (view?._id === deletedId) {
        setView(null);
        setReply("");
      }
      const fresh = await reload();
      emitMessagesUpdated(fresh?.unread);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Contact messages"
        subtitle={
          data
            ? `${data.unread} unread message${data.unread === 1 ? "" : "s"}`
            : "Messages sent from the Contact page."
        }
      />

      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={status === t.key}
            onClick={() => {
              setStatus(t.key);
              setPage(1);
            }}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
              status === t.key
                ? "border-pine-700 bg-pine-700 text-white"
                : "border-line bg-white text-pine-700 hover:bg-pine-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card mb-5 p-4 sm:w-96">
        <label className="label" htmlFor="ms">
          Search messages
        </label>
        <input
          id="ms"
          className="input"
          placeholder="Name, email, subject or text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && !data ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : data.data.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No messages found"
          text="Messages from the Contact page will appear here."
        />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Subject</th>
                  <th>Message</th>
                  <th>Received</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((m) => (
                  <tr
                    key={m._id}
                    className={m.read === true ? "" : "bg-pine-50/60"}
                  >
                    <td>
                      <p
                        className={
                          m.read === true ? "font-medium" : "font-bold"
                        }
                      >
                        {m.read !== true && (
                          <span
                            className="mr-2 inline-block h-2 w-2 rounded-full bg-chili-500 align-middle"
                            aria-label="Unread"
                          />
                        )}
                        {m.name}
                      </p>
                      <p className="text-xs text-ink-soft">{m.email}</p>
                      {m.repliedAt && (
                        <span className="badge mt-1 bg-emerald-100 text-emerald-800">
                          Replied
                        </span>
                      )}
                    </td>
                    <td className="max-w-[160px] truncate">
                      {m.subject || "-"}
                    </td>
                    <td
                      className="max-w-[260px] truncate text-ink-soft"
                      title={m.message}
                    >
                      {m.message}
                    </td>
                    <td className="whitespace-nowrap">
                      {formatDateTime(m.createdAt)}
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="btn-outline btn-sm"
                          onClick={() => openMessage(m)}
                        >
                          Read
                        </button>
                        <button
                          type="button"
                          className="btn-outline btn-sm"
                          onClick={() => toggleRead(m)}
                          aria-label={
                            m.read === true ? "Mark as unread" : "Mark as read"
                          }
                          title={
                            m.read === true ? "Mark as unread" : "Mark as read"
                          }
                        >
                          {m.read === true ? (
                            <Mail className="h-4 w-4" />
                          ) : (
                            <MailOpen className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          className="btn-danger btn-sm"
                          onClick={() => setDeleteTarget(m)}
                          aria-label="Delete message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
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
        onClose={closeModal}
        title={view?.subject || "Message"}
        wide
      >
        {view && (
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-paper p-3">
              <p className="font-semibold">{view.name}</p>
              <a
                className="text-pine-700 hover:underline"
                href={`mailto:${view.email}`}
              >
                {view.email}
              </a>
              <p className="mt-1 text-xs text-ink-faint">
                {formatDateTime(view.createdAt)}
              </p>
            </div>
            <p className="whitespace-pre-line leading-relaxed text-ink-soft">
              {view.message}
            </p>

            {(view.replies || []).length > 0 && (
              <div className="space-y-3 border-t border-line pt-4">
                <p className="font-bold">Conversation</p>
                {view.replies.map((r, i) => (
                  <div
                    key={i}
                    className={`rounded-lg border p-3 ${
                      r.role === "customer"
                        ? "ml-6 border-pine-200 bg-pine-50/70"
                        : "mr-6 border-emerald-200 bg-emerald-50"
                    }`}
                  >
                    <p className="whitespace-pre-line text-ink">{r.text}</p>
                    <p className="mt-2 text-xs text-ink-faint">
                      {r.role === "customer" ? "Customer" : r.by || "Admin"} ·{" "}
                      {formatDateTime(r.at)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={sendReply}
              className="space-y-3 border-t border-line pt-4"
            >
              <label className="label" htmlFor="reply">
                Reply to {view.name} (sent to {view.email})
              </label>
              <textarea
                id="reply"
                rows={5}
                className="input"
                maxLength={3000}
                placeholder="Write your reply here..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />
              <div className="flex flex-wrap justify-between gap-3">
                <button
                  type="button"
                  className="btn-danger"
                  disabled={busy || sending}
                  onClick={() => setDeleteTarget(view)}
                >
                  Delete
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={sending || reply.trim().length < 2}
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {sending ? "Sending..." : "Send reply"}
                </button>
              </div>
            </form>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        danger
        loading={busy}
        title="Delete this message?"
        message="This message will be permanently deleted."
        confirmText="Delete"
        onConfirm={remove}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}