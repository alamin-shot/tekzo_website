import { useState, useRef } from "react";

export function useNavHoverEffect() {
  const [isHovered, setIsHovered] = useState(false);
  // Mobile never hovers this menu (it uses SidebarFunction instead), so
  // deferring the mount until first hover keeps the mega-menu's markup/images
  // out of mobile hydration entirely instead of just CSS-hiding it.
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsHovered(true);
    setHasOpenedOnce(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 100);
  };

  const handleClose = () => {
    setIsHovered(false);
  };

  return { isHovered, setIsHovered, handleEnter, handleLeave, handleClose, hasOpenedOnce };
}
