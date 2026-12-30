/** What is on sale of one used model. Null: the API's answer did not say. */
export type UsedModelStock = {
  availableCount: number | null;
  lowestPrice: number | null;
  isSoldOut: boolean;
  recentlySold: unknown[];
};

export type SimilarModel = {
  slug: string;
  name: string;
  available: number;
};
