// Builders for <QuickAnswers>. Every sentence is derived from API data for
// the page — nothing here is invented. When a fact is missing, the question
// is skipped rather than answered vaguely.
export { buildUsedDeviceAnswers } from "@/lib/seo/quickAnswers/buildUsedDeviceAnswers";
export { buildListingAnswers } from "@/lib/seo/quickAnswers/buildListingAnswers";
export { buildProductAnswers } from "@/lib/seo/quickAnswers/buildProductAnswers";

