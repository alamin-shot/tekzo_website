"use client";

import { Check, Copy } from "lucide-react";
import css from "@/app/styles/coupon/ticket.module.css";
import { COUPON_TEXT } from "@/data/ReuseableComponent/ProductDetails/Coupon/coupon.data";
import { couponMinimum, couponSaving } from "@/helpers/ReuseableComponent/ProductDetails/Coupon/coupon.helpers";
import { useCouponTicket } from "@/hooks/ReuseableComponent/ProductDetails/Coupon/useCouponTicket";
import { useSeenOnce } from "@/hooks/ReuseableComponent/ProductDetails/Coupon/useSeenOnce";
import type { JsonRecord } from "@/types/json";
import CouponMessage from "@/Components/ReuseableComponent/ProductDetails/Coupon/CouponMessage";

interface CouponTicketProps {
  coupon: JsonRecord;
  /** "bar": the bottom bar on large screens. "page": full width, inside the page. */
  place: "bar" | "page";
}

export default function CouponTicket({ coupon, place }: CouponTicketProps) {
  const code = String(coupon.code);
  const ticket = useCouponTicket(code);
  const { ref, seen } = useSeenOnce<HTMLDivElement>();
  const saving = couponSaving(coupon);
  const copied = ticket.open && ticket.result === "copied";

  return (
    <div ref={ref} className={css.coupon} data-place={place} data-seen={seen || undefined} data-copied={copied || undefined}>
      <button type="button" onClick={ticket.copy} className={css.ticket} aria-label={`Copy coupon code ${code}${saving ? `, save ${saving}` : ""}`}>
        <span className={css.stub}>
          {saving ? <small>{COUPON_TEXT.save}</small> : null}
          <b data-long={saving.length > 5 || undefined}>{saving || COUPON_TEXT.noAmount}</b>
        </span>
        <span className={css.body}>
          <span className={css.words}>
            <span className={css.code} data-long={code.length > 10 || undefined}>{code}</span>
            <span className={css.hint}>{COUPON_TEXT.hint}</span>
          </span>
          <span className={css.icon}>{copied ? <Check strokeWidth={2.6} /> : <Copy strokeWidth={2.2} />}</span>
          <i className={css.shine} />
        </span>
      </button>
      <CouponMessage code={code} minimum={couponMinimum(coupon)} ticket={ticket} />
    </div>
  );
}
