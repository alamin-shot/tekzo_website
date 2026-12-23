import AddressLabelFields from "@/Components/Affiliate/Tabs/AddressTab/AddressLabelFields";
import AreaThanaFields from "@/Components/Affiliate/Tabs/AddressTab/AreaThanaFields";
import CancelSection from "@/Components/Affiliate/Tabs/AddressTab/CancelSection";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

interface AddressLabelFormProps {
  addressTab: ReturnType<typeof useAddressTab>;
}

export default function AddressLabelForm({ addressTab }: AddressLabelFormProps) {
  const {
    handleSubmit, isLight, fullName, setFullName, phone, setPhone, streetAddress,
    setStreetAddress, isDefaultShipping, setIsDefaultShipping, setModalOpen, loading,
  } = addressTab;

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      <AddressLabelFields addressTab={addressTab} />

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Full Recipient Name</label>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Contact Phone No</label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border font-mono transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Street Address / House / Flat</label>
        <input
          type="text"
          required
          value={streetAddress}
          onChange={(e) => setStreetAddress(e.target.value)}
          placeholder="House 24, Road 11, Block D"
          className={`w-full px-3 py-2 rounded-xl border transition-all ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                  }`}
        />
      </div>

      <AreaThanaFields addressTab={addressTab} />

      <div className="pt-1">
        <label className={`flex items-center gap-2 cursor-pointer ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
          <input
            type="checkbox"
            checked={isDefaultShipping}
            onChange={(e) => setIsDefaultShipping(e.target.checked)}
            className={`rounded ${isLight ? "border-slate-300 text-sky-600 focus:ring-sky-500" : "border-dash-border"}`}
          />
          <span>Set as default primary dispatch location</span>
        </label>
      </div>

      <CancelSection
        setModalOpen={setModalOpen}
        isLight={isLight}
        loading={loading}
      />
    </form>
  );
}
