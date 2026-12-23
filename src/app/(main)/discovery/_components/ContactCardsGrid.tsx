import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import Link from "next/link";

export default function ContactCardsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      {[
        {
          icon: FaEnvelope,
          title: "Email Support",
          detail: "support@tekzo.com.bd",
          description:
            "Send us an email anytime - we typically respond within 2 hours",
          gradient: "from-secondary/20 to-secondary/5",
          iconBg: "bg-secondary/10",
          href: "mailto:support@tekzo.com.bd",
        },
        {
          icon: FaPhone,
          title: "Phone Support",
          detail: "+8801897-715222",
          description:
            "Call our hotline for immediate assistance and expert guidance",
          gradient: "from-primary/20 to-primary/5",
          iconBg: "bg-primary/10",
          href: "tel:+8801897715222",
        },
        {
          icon: FaMapMarkerAlt,
          title: "Visit Our Store",
          detail: "Dhaka, Bangladesh",
          description:
            "Experience our products in person at our flagship showroom",
          gradient: "from-secondary/20 to-secondary/5",
          iconBg: "bg-secondary/10",
          href: "/outlets",
        },
      ].map((contact, index) => {
        const Icon = contact.icon;
        return (
          <Link
            key={index}
            href={contact.href}
            className={`bg-dark bg-gradient-to-br ${contact.gradient} rounded-3xl p-6 lg:p-8
                               hover:shadow-lg transition-all duration-300 group cursor-pointer block border border-gray-100`}
          >
            <div
              className={`w-14 h-14 lg:w-16 lg:h-16 ${contact.iconBg} rounded-2xl 
                                 flex items-center justify-center mb-5 shadow-sm 
                                 group-hover:scale-110 transition-transform`}
            >
              <Icon className="text-2xl lg:text-3xl text-secondary" />
            </div>
            <h3 className="text-lg lg:text-xl font-bold text-gray-900 mb-2">
              {contact.title}
            </h3>
            <p className="text-base font-semibold text-secondary mb-3">
              {contact.detail}
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {contact.description}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
