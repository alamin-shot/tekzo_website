import { X } from "lucide-react";
import css from "@/app/styles/coupon/message.module.css";
import { COUPON_TEXT } from "@/data/ReuseableComponent/ProductDetails/Coupon/coupon.data";
import type { useCouponTicket } from "@/hooks/ReuseableComponent/ProductDetails/Coupon/useCouponTicket";

interface CouponMessageProps {
  code: string;
  ticket: ReturnType<typeof useCouponTicket>;
}

/** Says where the code goes, and shows it being typed into a small copy of the checkout box. */
export default function CouponMessage({ code, ticket }: CouponMessageProps) {
  const { open, result, turn, close, setHeld, messageRef } = ticket;
  const title = result === "copied" ? COUPON_TEXT.title : COUPON_TEXT.copyFailed;

  return (
    <>
      <span role="status" className="sr-only">{open ? `${title}. ${COUPON_TEXT.where}` : ""}</span>
      <div
        ref={messageRef}
        className={css.message}
        data-open={open || undefined}
        inert={!open}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
      >
        <p className={css.title}>{title}</p>
        <p className={css.where}>{COUPON_TEXT.where}</p>
        <div key={turn} className={css.box} aria-hidden="true">
          <span className={css.label}>{COUPON_TEXT.boxLabel}</span>
          <span className={css.field} data-long={code.length > 10 || undefined}><span className={css.typed}>{code}</span><i className={css.caret} /></span>
          <span className={css.apply}>{COUPON_TEXT.apply}</span>
        </div>
        <button type="button" onClick={close} className={css.close} aria-label={COUPON_TEXT.close}><X /></button>
      </div>
    </>
  );
}
