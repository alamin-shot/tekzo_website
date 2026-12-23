import { Headphones, MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { nodeOf, str } from "@/lib/render";
import { requireString } from "@/lib/json";

interface InfoMapColumnSectionProps {
  address: {};
  phone: {};
  email: {};
  locationLink: {};
}

export default function InfoMapColumnSection({ address, phone, email, locationLink }: InfoMapColumnSectionProps) {
  return (
    <div className="lg:col-span-1 bg-dark p-6 sm:p-8 my-rounded border border-gray-100 shadow-sm space-y-6 flex flex-col justify-between">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-primary text-xs font-bold uppercase tracking-wider mb-2.5 border border-gray-200/70 shadow-2xs">
          <Headphones size={13} className="text-primary" />
          Direct Channels
        </div>
        <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-5">Office & Support</h3>

        <div className="space-y-4">
          {/* Address Item */}
          <div className="flex items-start gap-3.5 p-3.5 bg-white/70 rounded-xl border border-gray-200/60 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <MapPin size={18} />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Head Office</h4>
              <p className="text-sm font-semibold text-gray-800 leading-relaxed mt-0.5">{nodeOf(address)}</p>
            </div>
          </div>

          {/* Phone Item */}
          <a
            href={`tel:${requireString(phone).replace(/\s+/g, "")}`}
            className="flex items-start gap-3.5 p-3.5 bg-white/70 rounded-xl border border-gray-200/60 shadow-2xs hover:bg-white transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone size={18} />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Direct Phone</h4>
              <p className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors mt-0.5">{nodeOf(phone)}</p>
            </div>
          </a>

          {/* Email Item */}
          <a href={`mailto:${String(email)}`} className="flex items-start gap-3.5 p-3.5 bg-white/70 rounded-xl border border-gray-200/60 shadow-2xs hover:bg-white transition-all group">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
              <Mail size={18} />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Official Email</h4>
              <p className="text-sm font-semibold text-gray-800 group-hover:text-secondary transition-colors mt-0.5 truncate">{nodeOf(email)}</p>
            </div>
          </a>

          {/* Working Hours */}
          <div className="flex items-start gap-3.5 p-3.5 bg-white/70 rounded-xl border border-gray-200/60 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Clock size={18} />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Support Hours</h4>
              <p className="text-sm font-semibold text-gray-800 leading-relaxed mt-0.5">10:00 AM – 08:00 PM (Everyday)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Preview */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Live Map</span>
          <a href={str(locationLink)} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1">
            Open in Maps <ArrowUpRight size={13} />
          </a>
        </div>
        <div className="w-full h-48 sm:h-52 rounded-2xl overflow-hidden relative border border-gray-200/90 shadow-2xs">
          <iframe
            src={str(locationLink)}
            className="w-full h-full transition-all duration-500 ease-in-out"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="TEKZO Location Map"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
