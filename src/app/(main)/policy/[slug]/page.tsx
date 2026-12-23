import Banner from "@/Components/ReuseableComponent/Banner";
import { getPolicies, getPolicyBySlug } from "@/lib/api";
import { formatHtml } from "@/lib/formatHtml";
import { fieldsOf, mapList, rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import type { ParamsOnlyProps } from "@/types/route";
export { generateMetadata } from "@/app/(main)/policy/[slug]/_components/page.metadata";

export const revalidate = 3600;

export async function generateStaticParams() {
  const policies = await getPolicies();
  return mapList(policies, (policy) => ({ slug: fieldsOf(policy).type }));
}

const Policy = async ({ params }: ParamsOnlyProps) => {
  const { slug } = await params;
  const data = await getPolicyBySlug(slug);

  if (!data) {
    return (
      <div className="container pt-7 lg:pt-15 text-gray-700">
        <p>Content not found.</p>
      </div>
    );
  }

  // `privacyText.x` on a truthy payload (a primitive has no fields, as before)
  const privacyText = fieldsOf(data);

  return (
    <div>
      <Banner h1
        image={
          rec(privacyText.seoData)?.banner || "/loginPage/contact-about-bg.webp"
        }
        title={privacyText.name ?? slug}
      />
      {nodeOf(privacyText.value && (
        <div className="container pt-7 lg:pt-15">
          <div
            className="
              prose max-w-none
              overflow-x-auto
              break-words
              [&_*]:max-w-full
              [&_img]:h-auto
              [&_img]:max-w-full
              [&_iframe]:max-w-full
              [&_pre]:overflow-x-auto
              [&_table]:w-max
              [&_table]:mt-4
              [&_table]:min-w-full
              [&_table]:border-collapse
              [&_table]:block
              [&_table]:overflow-x-auto
              [&_td]:whitespace-nowrap
              [&_th]:whitespace-nowrap
              rendered-html
              "
            dangerouslySetInnerHTML={{ __html: formatHtml(privacyText.value) }}
          />
        </div>
      ))}
    </div>
  );
};

export default Policy;
