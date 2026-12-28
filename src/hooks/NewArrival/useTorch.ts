import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { HOLD_MS } from "@/data/NewArrival/torch.data";

type Spot = { x: number; y: number };
type Places = { left: number; top: number; spots: Spot[]; reach: number };

/**
 * The torch: a dark layer with a hole that follows the pointer. The places of the
 * phones are measured once, when a pointer arrives, and the layer is moved without React.
 */
export function useTorch() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);
  const places = useRef<Places | null>(null);
  const hold = useRef<{ index: number; timer?: ReturnType<typeof setTimeout> }>({ index: -1 });
  const [found, setFound] = useState<number[]>([]);
  const [shown, setShown] = useState<number | null>(null);
  const [sweeps, setSweeps] = useState(false);

  // One slow sweep when the shelf comes into view, to show what the light does
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSweeps(true);
      watcher.disconnect();
    }, { threshold: 0.4 });
    watcher.observe(scene);
    const held = hold.current;
    return () => {
      watcher.disconnect();
      clearTimeout(held.timer);
    };
  }, []);

  const measure = (): Places | null => {
    const scene = sceneRef.current;
    if (!scene) return null;
    const { left, top } = scene.getBoundingClientRect();
    const boxes = [...scene.querySelectorAll("[data-phone]")].map((phone) => phone.getBoundingClientRect());
    // Page coordinates, so scrolling doesn't make them wrong
    places.current = { left: left + scrollX, top: top + scrollY, reach: (boxes[0]?.width ?? 0) * 0.6, spots: boxes.map((box) => ({ x: box.left - left + box.width / 2, y: box.top - top + box.height / 2 })) };
    return places.current;
  };

  const find = (index: number) => {
    clearTimeout(hold.current.timer);
    const spot = places.current?.spots[index];
    if (spot) sceneRef.current?.style.setProperty("--card-x", `${Math.round(spot.x)}px`);
    setFound((now) => (now.includes(index) ? now : [...now, index]));
    setShown(index);
  };

  /** Moves the light, and starts the clock when it reaches another phone. */
  const light = ({ x, y }: Spot) => {
    if (sweeps) setSweeps(false);
    if (torchRef.current) torchRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const { spots = [], reach = 0 } = places.current ?? {};
    const distances = spots.map((spot) => Math.hypot(spot.x - x, spot.y - y));
    const nearest = distances.indexOf(Math.min(...distances));
    const index = distances[nearest] <= reach ? nearest : -1;
    if (index === hold.current.index) return;
    clearTimeout(hold.current.timer);
    hold.current = { index, timer: index < 0 ? undefined : setTimeout(() => find(index), HOLD_MS) };
  };

  const onPointerMove = (event: PointerEvent) => {
    const { left, top } = places.current ?? measure() ?? { left: 0, top: 0 };
    light({ x: event.pageX - left, y: event.pageY - top });
  };
  const forget = () => {
    clearTimeout(hold.current.timer);
    hold.current = { index: -1 };
    places.current = null;
  };
  /** Tab moves the light from phone to phone. */
  const focus = (index: number) => {
    const spot = measure()?.spots[index];
    if (spot) light(spot);
  };

  const handlers = { onPointerEnter: () => void measure(), onPointerDown: () => void measure(), onPointerMove, onPointerLeave: forget, onPointerCancel: forget };
  return { sceneRef, torchRef, handlers, focus, find, found, shown, sweeps };
}
