import type { AutoplayOptions, SwiperModule } from "swiper/types";

// Use instead of Swiper's own Autoplay module; it reads the same `autoplay` option.
//
// Swiper's module asks for a new frame 60 times a second to publish the time
// left, which nothing here shows. On the home page that kept a phone's
// processor busy all the time, so every tap had to wait (INP). This one sets a
// single timer per slide, and none while the slider is off screen, the tab is
// hidden, or a finger or mouse is holding it.
export const QuietAutoplay: SwiperModule = ({ swiper, extendParams, on }) => {
  extendParams({ autoplay: { enabled: false, delay: 3000, pauseOnMouseEnter: false, disableOnInteraction: false } });

  let timer: ReturnType<typeof setTimeout> | undefined;
  let observer: IntersectionObserver | undefined;
  let isRunning = false, isOnScreen = true, isHovered = false, isTouched = false;

  // Swiper adds `enabled: true` itself when a slider passes the option; its types leave that out.
  const settings = (): AutoplayOptions & { enabled?: boolean } => {
    const { autoplay } = swiper.params;
    return typeof autoplay === "object" ? autoplay : {};
  };

  const wait = (extra = 0) => {
    clearTimeout(timer);
    if (!isRunning || swiper.destroyed || !isOnScreen || isHovered || isTouched || document.hidden) return;
    timer = setTimeout(advance, (settings().delay ?? 3000) + extra);
  };

  function advance() {
    if (swiper.destroyed) return;
    const speed = swiper.params.speed ?? 300;
    wait(speed); // in case this step moves nothing; a real move restarts the wait when it ends
    if (!swiper.isEnd || swiper.params.loop || swiper.params.rewind) swiper.slideNext(speed, true);
    else swiper.slideTo(0, speed, true);
  }

  const onVisibility = () => wait();
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    isHovered = true;
    wait();
  };
  const onLeave = () => {
    isHovered = false;
    wait();
  };

  on("init", () => {
    if (!settings().enabled) return;
    isRunning = true;
    document.addEventListener("visibilitychange", onVisibility);
    if (settings().pauseOnMouseEnter) {
      swiper.el.addEventListener("pointerenter", onEnter);
      swiper.el.addEventListener("pointerleave", onLeave);
    }
    observer = new IntersectionObserver((entries) => {
      isOnScreen = entries[entries.length - 1].isIntersecting;
      wait();
    });
    observer.observe(swiper.el);
    wait();
  });

  on("transitionEnd", () => wait());
  on("sliderFirstMove", () => {
    isTouched = true;
    wait();
  });
  on("touchEnd", () => {
    if (!isTouched) return;
    isTouched = false;
    if (settings().disableOnInteraction) isRunning = false;
    wait(swiper.params.speed);
  });

  on("destroy", () => {
    isRunning = false;
    clearTimeout(timer);
    observer?.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    swiper.el?.removeEventListener("pointerenter", onEnter);
    swiper.el?.removeEventListener("pointerleave", onLeave);
  });
};
