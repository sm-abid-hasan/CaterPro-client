"use client";

// The business questions shown to people who want to become a Catering Manager.
// Used on the Register page and on the "Become a Partner" dashboard page.
export const emptyPartnerForm = { businessName: "", businessPhone: "", businessAddress: "", businessDescription: "" };

export function validatePartner(form) {
  const errors = {};
  if (form.businessName.trim().length < 2) errors.businessName = "Please enter your business name.";
  if (!/^[+\d][\d\s-]{6,19}$/.test(form.businessPhone.trim())) errors.businessPhone = "Enter a valid business phone number.";
  if (form.businessAddress.trim().length < 5) errors.businessAddress = "Please enter your business address.";
  return errors;
}

// Converts the form into the data our API expects.
export const toApplicationPayload = (form) => ({
  businessName: form.businessName.trim(),
  phone: form.businessPhone.trim(),
  address: form.businessAddress.trim(),
  description: form.businessDescription.trim(),
});

export default function PartnerFields({ form, setForm, errors = {} }) {
  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  return (
    <div className="space-y-4 rounded-xl border border-turmeric-200 bg-turmeric-50/50 p-4">
      <p className="text-sm font-semibold text-pine-800">Tell us about your catering business</p>
      <div>
        <label className="label" htmlFor="businessName">Business name</label>
        <input id="businessName" className="input" value={form.businessName} onChange={update("businessName")} maxLength={100} />
        {errors.businessName && <p className="field-error">{errors.businessName}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="businessPhone">Business phone</label>
          <input id="businessPhone" type="tel" className="input" placeholder="+8801XXXXXXXXX" value={form.businessPhone} onChange={update("businessPhone")} />
          {errors.businessPhone && <p className="field-error">{errors.businessPhone}</p>}
        </div>
        <div>
          <label className="label" htmlFor="businessAddress">Business address</label>
          <input id="businessAddress" className="input" value={form.businessAddress} onChange={update("businessAddress")} maxLength={200} />
          {errors.businessAddress && <p className="field-error">{errors.businessAddress}</p>}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="businessDescription">What do you cook? (optional)</label>
        <textarea id="businessDescription" rows={3} className="input" maxLength={1000} placeholder="Cuisine, experience, events you cater..." value={form.businessDescription} onChange={update("businessDescription")} />
      </div>
    </div>
  );
}
