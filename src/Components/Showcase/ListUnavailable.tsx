import { CloudOff } from "lucide-react";
import { BUTTON } from "@/data/Showcase/showcase.data";

interface ListUnavailableProps {
  /** Ends "We couldn't load …". */
  what: string;
  href: string;
}

/** The shop's data couldn't be read. A plain link: it loads the page again, with or without script. */
export default function ListUnavailable({ what, href }: ListUnavailableProps) {
  return (
    <div role="alert" className="my-mt flex flex-col items-center rounded-[36px] bg-white px-6 py-20 text-center">
      <CloudOff className="mb-5 size-12 text-ink-soft" strokeWidth={1.4} aria-hidden />
      <h2 className="text-2xl font-semibold text-ink">We couldn’t load {what}</h2>
      <p className="mb-7 mt-2 max-w-sm text-base text-ink-soft">Something went wrong on our side. Your cart and wishlist are safe.</p>
      <a href={href} className={`${BUTTON.dark} h-[54px] px-8 text-base`}>Try again</a>
    </div>
  );
}
