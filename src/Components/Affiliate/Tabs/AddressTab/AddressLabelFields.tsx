import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

interface AddressLabelFieldsProps {
  addressTab: ReturnType<typeof useAddressTab>;
}

export default function AddressLabelFields({ addressTab }: AddressLabelFieldsProps) {
  const { isLight, title, setTitle, addressType, setAddressType } = addressTab;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Address Label</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Studio / Office / Home"
          className={`w-full px-3 py-2 rounded-xl border transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
        />
      </div>
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Location Type</label>
        <select
          value={addressType}
          onChange={(e) => setAddressType(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border cursor-pointer transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
        >
          <option value="Office">Office / Studio</option>
          <option value="Home">Home / Residence</option>
          <option value="Warehouse">Warehouse / Depot</option>
        </select>
      </div>
    </div>
  );
}
