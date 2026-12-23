/** Plain-text job field split back into a subheading + bullet points. */
export type JobTextBlock = {
  heading: string | null;
  items: string[];
};
