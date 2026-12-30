"use client";
import { useState } from "react";
import { Mail, MessageSquareReply } from "lucide-react";
import { toQuery } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatDateTime } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import Pagination from "@/components/common/Pagination";
import Modal from "@/components/common/Modal";
import { TableSkeleton } from "@/components/common/Skeleton";

export default function CustomerMessages() {
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);

  const { data, loading, error, reload } = useApi(
    `/messages/my${toQuery({ page, limit: 10 })}`,
  );

  return (
    <>
      <PageHeader
        title="My messages & replies"
        subtitle="Messages you sent via Contact and replies from Admin."
      />

      {loading && !data ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : data.data.length === 0 ? (
        <EmptyState
          icon={Mail}
          title="No messages yet"
          text="When you send a message from the Contact page, admin replies will appear here."
        />
      ) : (
        <>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Your message</th>
                  <th>Status</th>
                  <th>Sent</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((m) => {
                  const replyCount = (m.replies || []).length;
                  return (
                    <tr key={m._id}>
                      <td className="font-medium">
                        {m.subject || "Contact message"}
                      </td>
                      <td
                        className="max-w-[280px] truncate text-ink-soft"
                        title={m.message}
                      >
                        {m.message}
                      </td>
                      <td>
                        {replyCount > 0 ? (
                          <span className="badge bg-emerald-100 text-emerald-800">
                            Replied ({replyCount})
                          </span>
                        ) : (
                          <span className="badge bg-amber-100 text-amber-800">
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap">
                        {formatDateTime(m.createdAt)}
                      </td>
                      <td>
                        <button
                          className="btn-outline btn-sm"
                          onClick={() => setView(m)}
                        >
                          View thread
                        </button>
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
        title={view?.subject || "Message thread"}
        wide
      >
        {view && (
          <div className="space-y-4 text-sm">
            <div className="rounded-lg bg-paper p-3">
              <p className="text-xs font-semibold text-ink-faint">
                Your message
              </p>
              <p className="mt-1 whitespace-pre-line leading-relaxed text-ink">
                {view.message}
              </p>
              <p className="mt-2 text-xs text-ink-faint">
                Sent on {formatDateTime(view.createdAt)}
              </p>
            </div>

            <div className="space-y-3 border-t border-line pt-4">
              <p className="flex items-center gap-2 font-bold">
                <MessageSquareReply className="h-4 w-4 text-pine-700" />
                Admin replies
              </p>

              {(view.replies || []).length === 0 ? (
                <p className="rounded-lg border border-line bg-white p-3 text-ink-soft">
                  No reply from Admin yet.
                </p>
              ) : (
                view.replies.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 p-3"
                  >
                    <p className="whitespace-pre-line text-ink">{r.text}</p>
                    <p className="mt-2 text-xs text-ink-faint">
                      Replied by {r.by || "Admin"} on {formatDateTime(r.at)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
