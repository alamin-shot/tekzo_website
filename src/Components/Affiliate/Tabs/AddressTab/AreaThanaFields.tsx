import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

interface AreaThanaFieldsProps {
  addressTab: ReturnType<typeof useAddressTab>;
}

export default function AreaThanaFields({ addressTab }: AreaThanaFieldsProps) {
  const { isLight, area, setArea, city, setCity } = addressTab;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>Area / Thana</label>
        <input
          type="text"
          required
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Banani"
          className={`w-full px-3 py-2 rounded-xl border transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
        />
      </div>
      <div>
        <label className={`block font-semibold mb-1 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>City / Division</label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={`w-full px-3 py-2 rounded-xl border cursor-pointer transition-all ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                        : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-dash-border-focus"
                    }`}
        >
          <option value="Dhaka">Dhaka</option>
          <option value="Chittagong">Chittagong</option>
          <option value="Sylhet">Sylhet</option>
          <option value="Rajshahi">Rajshahi</option>
          <option value="Khulna">Khulna</option>
        </select>
      </div>
    </div>
  );
}
