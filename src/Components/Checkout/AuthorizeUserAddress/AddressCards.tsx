import { fieldsOf } from "@/lib/json";
import { addressRecipientOf, addressContactOf, addressLabelOf } from "@/lib/address";
import { idKey, nodeOf } from "@/lib/render";
import { Check } from "lucide-react";
import type { useAuthorizeUserAddress } from "@/Components/Checkout/AuthorizeUserAddress/hooks/useAuthorizeUserAddress";

type AddressCardsProps = Pick<
  ReturnType<typeof useAuthorizeUserAddress>,
  | "filteredAddresses" | "selectedId" | "handleSelect" | "formatAddress"
>;

export default function AddressCards({ filteredAddresses, selectedId, handleSelect, formatAddress }: AddressCardsProps) {
  return (
    <div className="grid gap-3 min-h-[100px]">
      {filteredAddresses.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-6">
          No saved addresses here yet
        </p>
      ) : (
        filteredAddresses.map((addr) => {
          const isSelected = selectedId === fieldsOf(addr).id;
          // Who receives it: the address's saved recipient, else the customer.
          const receiver = addressRecipientOf(addr) ?? addressContactOf(addr);
          return (
            <div
              key={idKey(addr)}
              onClick={() => handleSelect(addr)}
              className={`flex items-start gap-3 rounded-xl px-4 py-3 cursor-pointer transition-all duration-200 border-1
            ${isSelected ? "bg-secondary/10 border-secondary shadow-sm" : "bg-dark border-transparent hover:border-gray-200"}`}
            >
              {/* Radio indicator */}
              <div
                className={`mt-1 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors
              ${isSelected ? "bg-secondary border-secondary" : "bg-dark border-gray-300"}`}
              >
                {isSelected && (
                  <Check
                    size={10}
                    className="text-white"
                    strokeWidth={3}
                  />
                )}
              </div>

              {/* Address info */}
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <p
                  className={`text-[11px] font-bold uppercase tracking-tight ${isSelected ? "text-secondary" : "text-gray-400"}`}
                >
                  {addressLabelOf(addr)}
                </p>

                <span
                  className={`text-sm leading-snug break-words ${isSelected ? "text-secondary font-medium" : "text-gray-700"}`}
                >
                  {formatAddress(addr)}
                </span>
                {receiver && (
                  <p className="text-xs text-gray-500">
                    Receiver: <span className="font-semibold text-gray-700">{[receiver.name, receiver.phone].filter(Boolean).join(" • ")}</span>
                    {addressRecipientOf(addr) ? <span className="ml-1 text-amber-600">(someone else)</span> : null}
                  </p>
                )}

                {/* Badges */}
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {nodeOf(fieldsOf(addr).is_default_shipping && (
                    <span className="text-[9px] font-bold bg-secondary/20 text-secondary px-2 py-0.5 rounded uppercase">
                      Default
                    </span>
                  ))}
                  {nodeOf(fieldsOf(addr).is_default_billing && (
                    <span className="text-[9px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded uppercase">
                      Billing
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
