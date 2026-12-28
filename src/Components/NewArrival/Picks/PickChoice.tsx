import ProductPhoto from "@/Components/Showcase/ProductPhoto";
import css from "@/app/styles/new-arrival/picks.module.css";
import tint from "@/app/styles/showcase/tint.module.css";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

export default function PickChoice({ product, onPick }: ShowcaseProductProps & { onPick: () => void }) {
  return (
    <button type="button" onClick={onPick} aria-label={`Pick ${product.name}`} className={`${css.choice} ${tint[product.tint]} relative min-w-0 grow basis-0 cursor-pointer overflow-hidden rounded-[30px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-white max-sm:rounded-3xl`}>
      <span className={css.photo}><ProductPhoto product={product} alt="" sizes="(max-width: 767px) 40vw, 270px" /></span>
      <span className="absolute inset-x-3 bottom-4 line-clamp-2 text-base font-medium leading-tight text-ink max-sm:text-sm">{product.name}</span>
    </button>
  );
}
