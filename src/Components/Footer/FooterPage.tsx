import Image from "next/image";
import type { CompanySettingProps } from "@/types/props/layout";
import type { FooterIconLink } from "@/types/nav";
import { rec } from "@/lib/json";
import Footer from "./Footer";
import About from "./About";
import PolicyLinks from "./PolicyLinks";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";
import Column1Section from "@/Components/Footer/Column1Section";

const FooterPage = async ({ companySetting }: CompanySettingProps) => {
  const cs = rec(companySetting);
  const paymentMethods: FooterIconLink[] = [
    { icon: "/payment-logo/visa.svg", title: "visa", link: "/" },

    { icon: "/payment-logo/master.svg", title: "master", link: "/" },

    { icon: "/payment-logo/american.svg", title: "american card", link: "/" },

    { icon: "/payment-logo/bksh.svg", title: "bkash", link: "/" },

    { icon: "/payment-logo/nagad.svg", title: "nagad", link: "/" },

    { icon: "/payment-logo/rocket.svg", title: "rocket", link: "/" },
  ];
  return (
    <Footer companySetting={companySetting}>
      <div className="max-w-362.5 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
        {/* Column 1: Logo & Contact */}
        <Column1Section cs={cs} />

        {/* Column 2: About (Server Component) */}
        <About />

        {/* Column 3: Policies (Server Component with API Fetch) */}
        <PolicyLinks />

        {/* Column 4: Payments & Store */}
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-sm mb-5 text-gray-800">Pay With</h3>

            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method, index) => (
                <Image key={index} src={method.icon} alt={method.title} className="w-auto" width={4000} height={3000}></Image>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold  text-sm mb-4 text-gray-800">Store</h3>

            <PreFetchLink prefetch={false} href={"/outlets"} className="inline-block gradient text-white px-8 py-2 rounded-md   text-sm hover:shadow-lg transition">
              Shop Location
            </PreFetchLink>
          </div>
        </div>
      </div>
    </Footer>
  );
};

export default FooterPage;
