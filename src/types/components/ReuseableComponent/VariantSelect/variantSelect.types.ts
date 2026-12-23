export type VariantSelectProps = {
  label: string;
  variants: unknown[];
  selectedId: string;
  isInStock: (variant: unknown) => boolean;
  onSelect: (variantId: string) => void;
};
