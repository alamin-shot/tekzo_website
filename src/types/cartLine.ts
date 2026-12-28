/** One product and variant on its way to the cart, as `GET /product/{slug}` returned them. */
export type CartLine = {
  product: unknown;
  variant: unknown;
  quantity: number;
};
