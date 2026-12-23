import { Home, Building, Phone } from "lucide-react";
import BottomActions from "@/Components/Affiliate/Tabs/AddressTab/BottomActions";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

interface SavedAddressGridProps {
  addressTab: ReturnType<typeof useAddressTab>;
}

export default function SavedAddressGrid({ addressTab }: SavedAddressGridProps) {
  const {
    addresses, isLight, setDefaultAddress, openEditModal, setDeleteId,
  } = addressTab;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {addresses.map((addr) => {
        const isHome = addr.addressType === "Home";

        return (
          <div
            key={addr.id}
            className={`rounded-3xl p-6 transition-all flex flex-col justify-between ${
                isLight
                  ? "bg-white border border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-sky-300 hover:shadow-md"
                  : "bg-dash-card border border-dash-border shadow-xs hover:border-dash-border-focus"
              }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"}`}>
                    {isHome ? <Home className="w-4 h-4" /> : <Building className="w-4 h-4" />}
                  </div>
                  <span className={`font-bold text-sm ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{addr.title || addr.addressType}</span>
                </div>

                <div className="flex items-center gap-1">
                  {addr.isDefaultShipping && (
                    <span
                      className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                          isLight ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        }`}
                    >
                      Default
                    </span>
                  )}
                </div>
              </div>

              <div className={`space-y-1 text-xs mb-4 ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>
                <p className={`font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{addr.fullName}</p>
                <p className="leading-relaxed">{addr.streetAddress}</p>
                <p>
                  {addr.area}, {addr.city} {addr.postalCode && `- ${addr.postalCode}`}
                </p>
                <p className="font-mono text-[11px] pt-1 flex items-center gap-1">
                  <Phone className={`w-3 h-3 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  <span className={isLight ? "text-slate-700" : ""}>{addr.phone}</span>
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <BottomActions
              isLight={isLight}
              addr={addr}
              setDefaultAddress={setDefaultAddress}
              openEditModal={openEditModal}
              setDeleteId={setDeleteId}
            />
          </div>
        );
      })}
    </div>
  );
}
