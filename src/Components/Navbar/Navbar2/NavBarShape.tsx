/**
 * The green bar: a rounded window over a strip twice as wide, which has the
 * cut-out in its middle. Moving the strip moves the cut-out. All parts use the
 * same CSS colour, so the bar stays one piece (see .site-nav in globals.css).
 */
export default function NavBarShape() {
  return (
    <div aria-hidden className="absolute inset-y-0 inset-x-3 overflow-hidden rounded-full">
      <div className="nav-slide absolute inset-y-0 -left-1/2 flex w-[200%]">
        <div className="flex-1 -mr-px bg-[#002620]!" />
        <div className="nav-notch shrink-0 w-[110px] lg:w-[137.5px] bg-[#002620]! mask-[url(/navbar/notch-phone.svg)] lg:mask-[url(/navbar/notch.svg)] mask-size-[100%_100%] mask-no-repeat" />
        <div className="flex-1 -ml-px bg-[#002620]!" />
        {/* Keeps the lower half filled while the cut-out gets shallower. */}
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-[#002620]!" />
      </div>
    </div>
  );
}
