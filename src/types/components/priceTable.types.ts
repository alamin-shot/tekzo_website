export type PriceTableRow = {
  key: string;
  label: string;
  href?: string;
  price: number;
  /** The last column: "3", "In stock", ... */
  availability: string;
};
