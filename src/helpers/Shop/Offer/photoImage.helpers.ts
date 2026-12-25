import { getImageProps } from "next/image";
import type { StageProduct } from "@/types/components/Shop/Offer/offerStage.types";

/** Photos are drawn a little larger than their 290px place, because their empty edges hang outside it. */
export const PHOTO_SIZES = "(max-width: 767px) 256px, 384px";

/** Loads photos before they are shown. Done when all are ready or have failed. */
export async function loadPhotos(products: StageProduct[]): Promise<void> {
  await Promise.all(products.map(({ photo }) => {
    const { props } = getImageProps({ src: photo, alt: "", fill: true, sizes: PHOTO_SIZES });
    const image = new window.Image();
    image.sizes = PHOTO_SIZES;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
    return image.decode().catch(() => undefined);
  }));
}
