"use client";

import Image from "next/image";
import { Cable, Headphones, Plug, Smartphone } from "lucide-react";
import type { DeviceImageProps } from "@/types/props/dashboard";
import { useDeviceImage } from "@/Components/Dashboard/Overview/devices/DeviceImage/hooks/useDeviceImage";

const ICON_CLS = "size-11 text-dash-text-secondary";

function placeholderFor(name: string) {
  const n = name.toLowerCase();
  if (/cable|usb/.test(n)) return <Cable className={ICON_CLS} strokeWidth={1.2} aria-hidden />;
  if (/adapter|charger|\d+w\b/.test(n)) return <Plug className={ICON_CLS} strokeWidth={1.2} aria-hidden />;
  if (/bud|pod|headphone|earphone/.test(n)) return <Headphones className={ICON_CLS} strokeWidth={1.2} aria-hidden />;
  return <Smartphone className={ICON_CLS} strokeWidth={1.2} aria-hidden />;
}

/**
 * Device photo with an icon placeholder when it is missing or fails (the
 * image CDN is down, backend doc). `unoptimized` until the backend confirms
 * the CDN host, so next.config stays unchanged.
 */
export default function DeviceImage({ src, name }: DeviceImageProps) {
  const { failed, setFailed } = useDeviceImage();

  if (!src || failed) {
    return placeholderFor(name);
  }
  return <Image src={src} alt={name} fill sizes="120px" unoptimized className="object-contain p-2" onError={() => setFailed(true)} />;
}
