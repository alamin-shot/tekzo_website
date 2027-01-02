import { useCallback, useEffect, useRef, useState } from "react";
import { COUPON_MESSAGE_MS } from "@/data/ReuseableComponent/ProductDetails/Coupon/coupon.data";
import { copyText } from "@/helpers/ReuseableComponent/ProductDetails/Coupon/coupon.helpers";

/** Copies the code and opens the message that says where to use it. */
export function useCouponTicket(code: string) {
  const [result, setResult] = useState<"copied" | "failed">("copied");
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false); // the mouse is on the message, so keep it open
  const [turn, setTurn] = useState(0); // a second copy plays the message again
  const messageRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const copy = async () => {
    setResult((await copyText(code)) ? "copied" : "failed");
    setOpen(true);
    setTurn((n) => n + 1);
  };

  useEffect(() => {
    if (!open) return;
    messageRef.current?.scrollIntoView({ block: "nearest" });
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, turn, close]);

  useEffect(() => {
    if (!open || held) return;
    const timer = setTimeout(close, COUPON_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [open, held, turn, close]);

  return { open, result, turn, copy, close, setHeld, messageRef };
}
