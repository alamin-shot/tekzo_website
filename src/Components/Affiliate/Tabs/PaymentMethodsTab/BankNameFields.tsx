import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

interface BankNameFieldsProps {
  paymentMethodsTab: ReturnType<typeof usePaymentMethodsTab>;
}

export default function BankNameFields({ paymentMethodsTab }: BankNameFieldsProps) {
  const {
    isLight, bankName, setBankName, accountName, setAccountName, accountNumber,
    setAccountNumber, branch, setBranch,
  } = paymentMethodsTab;

  return (
    <>
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Bank Name
        </label>
        <input
          type="text"
          required
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          placeholder="The City Bank Ltd"
          className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                      }`}
        />
      </div>

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          Account Holder Name
        </label>
        <input
          type="text"
          required
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          placeholder="Full Name as registered with bank"
          className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                      }`}
        />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Account Number
          </label>
          <input
            type="text"
            required
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="110123456789"
            className={`w-full px-3 py-2 rounded-xl border font-mono focus:outline-none transition ${
                          isLight
                            ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                            : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                        }`}
          />
        </div>
        <div>
          <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
            Branch
          </label>
          <input
            type="text"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            placeholder="Gulshan Branch"
            className={`w-full px-3 py-2 rounded-xl border focus:outline-none transition ${
                          isLight
                            ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                            : "bg-dash-surface border-dash-border text-dash-text-primary focus:border-dash-border-focus"
                        }`}
          />
        </div>
      </div>
    </>
  );
}
