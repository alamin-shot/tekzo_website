import LocationOpenMapsSection from "@/app/(main)/outlets/[id]/_components/LocationOpenMapsSection";
import { SERVICES } from "@/app/(main)/outlets/[id]/_components/page.data";
import { nodeOf } from "@/lib/render";
import { FiPhone, FiMail } from "react-icons/fi";
import Link from "next/link";
import type { JsonRecord } from "@/types/json";

interface InfoCardsSectionProps {
  outlet: JsonRecord;
  hours: string;
}

export default function InfoCardsSection({ outlet, hours }: InfoCardsSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 lg: dp">
      <LocationOpenMapsSection outlet={outlet} hours={hours} />

      {/* Services + Contact Card */}
      <div className="lg:col-span-8 p-6 lg:p-10 lg:p-16 bg-white rounded-3xl lg:rounded-[40px] border border-gray-100 shadow-sm flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-3xl lg:text-4xl font-extrabold mb-14 tracking-tight">
            Premium Experience
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {SERVICES.map((service, i) => (
              <div key={i} className="group/s">
                <div className="text-6xl lg:text-4xl text-gray-300 group-hover/s:text-primary transition-all duration-500 mb-6 group-hover/s:-translate-y-2">
                  {service.icon}
                </div>
                <h4 className="font-bold text-xl mb-3 tracking-tight">
                  {service.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-gray-50 flex flex-wrap gap-4 relative z-10">
          {nodeOf(outlet.phone && (
            <a
              href={`tel:${String(outlet.phone)}`}
              className="bg-orange-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-orange-700 transition-all active:scale-95"
            >
              <FiPhone /> Call Specialist
            </a>
          ))}
          {nodeOf(outlet.email && (
            <Link
              prefetch={false}
              href="/contact-us"
              className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-zinc-700 transition-all active:scale-95"
            >
              <FiMail /> Send Message
            </Link>
            // <a
            //   href={`mailto:${outlet.email}`}
            //   className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-zinc-700 transition-all active:scale-95"
            // >
            //   <FiMail /> Send Email
            // </a>
          ))}
        </div>
      </div>
    </div>
  );
}
