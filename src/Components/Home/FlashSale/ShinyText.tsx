interface ShinyTextProps {
  text: string;
  className?: string;
}

// A light band that sweeps over gold text. A window with a soft edge slides over
// a second, lighter copy, which slides the other way and so stays in place:
// both are plain moves, so the graphics chip does them (globals.css, .text-shine).
export default function ShinyText({ text, className = "" }: ShinyTextProps) {
  return (
    <span className={`text-shine ${className}`}>
      {text}
      <span aria-hidden className="text-shine-band">
        <span className="text-shine-copy">{text}</span>
      </span>
    </span>
  );
}
