import type { StarRatingProps } from "@/types/props/product";

export const StarRating = ({ rating, size = "text-sm" }: StarRatingProps) => (
  <div className={`flex text-primary ${size}`}>
    {[1, 2, 3, 4, 5].map((s) => (
      <span key={s} className={s <= Number(rating) ? "opacity-100" : "opacity-20"}>
        ★
      </span>
    ))}
  </div>
);
