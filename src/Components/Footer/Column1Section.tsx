import Image from "next/image";
import { str, nodeOf } from "@/lib/render";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { GrLocation } from "react-icons/gr";
import { FiPhone } from "react-icons/fi";
import { requireString } from "@/lib/json";
import { GoMail } from "react-icons/go";
import type { JsonRecord } from "@/types/json";

interface Column1SectionProps {
  cs: JsonRecord | undefined;
}

export default function Column1Section({ cs }: Column1SectionProps) {
  return (
    <div className="space-y-6">
      <Image src={str(cs?.company_logo) || "/logo.png"} alt={str(cs?.company_name) || "TEKZO"} width={180} height={60} className="w-32.5" />
      <div className="space-y-3">
        <h3 className="font-semibold text-base text-gray-800">
          <PreFetchLink prefetch={false} href="/contact-us" className="hover:text-primary transition">
            Contact Us
          </PreFetchLink>
        </h3>

        <div className="flex items-start gap-3 text-sm leading-relaxed">
          <span className="mt-1 text-lg">
            <GrLocation />
          </span>
          <span className="text-gray-700 font-light">{nodeOf(cs?.primary_address || "")}</span>
        </div>
        <div className="flex items-start gap-3 text-sm leading-relaxed">
          <span className="mt-1 text-lg">
            <FiPhone />
          </span>
          {cs?.primary_phone_number ? (
            <a href={`tel:${requireString(cs.primary_phone_number).replace(/[^\d+]/g, "")}`} className="text-gray-700 font-light hover:text-primary transition">
              {nodeOf(cs.primary_phone_number)}
            </a>
          ) : null}
        </div>
        <div className="flex items-start gap-3 text-sm leading-relaxed">
          <span className="mt-1 text-lg">
            <GoMail />
          </span>
          {cs?.support_email ? (
            <a href={`mailto:${cs.support_email}`} className="text-gray-700 font-light hover:text-primary transition">
              {nodeOf(cs.support_email)}
            </a>
          ) : null}
        </div>
      </div>
      <div>
        <h3 className="font-semibold mb-3 text-base text-gray-800">Complain / Advice</h3>
        <PreFetchLink prefetch={false} href="/contact-us" aria-label="Contact us with feedback" className="gradient text-white px-8 py-2 rounded-md text-sm hover:shadow-lg transition">
          Feedback
        </PreFetchLink>
      </div>
    </div>
  );
}
