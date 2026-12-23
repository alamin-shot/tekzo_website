/** Blog/AllPostsCard */
export type AllPostsCardProps = {
  post: unknown;
};

/** news/News: the raw /news list. */
export type NewsProps = {
  newsData?: unknown;
};

/** news/News card and modal. `totalCount` is the raw list length. */
export type NewsCardProps = {
  news: unknown;
  index: number;
  onClick: (news: unknown, index: number) => void;
  totalCount: unknown;
};

export type NewsModalProps = {
  news: unknown;
  index: number;
  onClose: () => void;
  totalCount: unknown;
};

/** news/NewsHomePage (no importers): card and modal. */
export type NewsHomeCardProps = {
  news: unknown;
  onClick: (news: unknown) => void;
};

export type NewsHomeModalProps = {
  news: unknown;
  onClose: () => void;
};

/** faq/TekzoFAQ: the raw /faqs list (EN + BN entries). */
export type TekzoFAQProps = {
  faqs?: unknown;
};

/** One FAQ card (`faq` is a raw entry; `index` is accepted but unused). */
export type FAQCardProps = {
  faq: unknown;
  index: number;
  lang: "en" | "bn";
};

/** FAQColumn (unused): a raw list of entries. */
export type FAQColumnProps = {
  faqs: unknown;
  lang: "en" | "bn";
};

/**
 * Contact/actions `submitContactForm` state (useActionState). `message` /
 * `errors` come from the API or the thrown error, unvalidated.
 */
export type ContactFormState = {
  success: boolean | null;
  message: unknown;
  errors?: unknown;
};
