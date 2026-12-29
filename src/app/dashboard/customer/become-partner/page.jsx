"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { formatDate } from "@/lib/utils";
import PageHeader from "@/components/common/PageHeader";
import PageLoader from "@/components/common/PageLoader";
import ErrorState from "@/components/common/ErrorState";
import PartnerFields, { emptyPartnerForm, toApplicationPayload, validatePartner } from "@/components/forms/PartnerFields";

export default function BecomePartnerPage() {
  const { data: application, loading, error, reload } = useApi("/manager-applications/mine");
  const [form, setForm] = useState(emptyPartnerForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const found = validatePartner(form);
    setErrors(found);
    if (Object.keys(found).length) return toast.error("Please fix the highlighted fields.");
    setSending(true);
    try {
      await api.post("/manager-applications", toApplicationPayload(form));
      toast.success("Application sent to the admin.");
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSending(false);
    }
  }

  if (loading) return <PageLoader />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <PageHeader title="Become a catering partner" subtitle="Apply to sell your catering packages on CaterPro. The admin reviews every application." />

      {application?.status === "pending" && (
        <div className="card flex gap-4 p-6">
          <Clock className="h-8 w-8 shrink-0 text-turmeric-500" />
          <div>
            <h2 className="text-lg font-bold">Your application is waiting for approval</h2>
            <p className="mt-1 text-sm text-ink-soft">Submitted on {formatDate(application.createdAt)} for <strong>{application.businessName}</strong>. You will get a notification when the admin decides.</p>
          </div>
        </div>
      )}

      {application?.status === "approved" && (
        <div className="card flex gap-4 p-6">
          <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-600" />
          <div>
            <h2 className="text-lg font-bold">Your application was approved</h2>
            <p className="mt-1 text-sm text-ink-soft">Please log out and log in again to open your Catering Manager dashboard.</p>
          </div>
        </div>
      )}

      {(!application || application.status === "rejected") && (
        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          {application?.status === "rejected" && (
            <div className="card flex gap-4 border-chili-100 p-6 xl:col-span-2">
              <XCircle className="h-8 w-8 shrink-0 text-chili-500" />
              <div>
                <h2 className="text-lg font-bold">Your last application was not approved</h2>
                {application.adminNote && <p className="mt-1 text-sm text-ink-soft">Reason: {application.adminNote}</p>}
                <p className="mt-1 text-sm text-ink-soft">You can update your details and apply again.</p>
              </div>
            </div>
          )}
          <form onSubmit={submit} className="card space-y-5 p-6" noValidate>
            <PartnerFields form={form} setForm={setForm} errors={errors} />
            <button className="btn-primary" disabled={sending}>{sending && <Loader2 className="h-4 w-4 animate-spin" />} Send application</button>
          </form>
        </div>
      )}
    </>
  );
}
