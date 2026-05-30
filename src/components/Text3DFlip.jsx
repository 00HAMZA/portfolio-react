export default function Text3DFlip({
  children,
  className = "",
  textClassName = "",
  flipTextClassName = "",
  rotateDirection = "top",
  staggerDuration = 0.04,
  staggerFrom = "first",
  flipText,
}) {
  const text = String(children);
  const back = flipText ?? text;
  const chars = [...text];
  const flipChars = [...back];
  const n = chars.length;

  function delay(i) {
    const ms = staggerDuration * 1000;
    if (staggerFrom === "last")   return (n - 1 - i) * ms;
    if (staggerFrom === "center") return Math.abs(i - Math.floor(n / 2)) * ms;
    return i * ms;
  }

  return (
    <span className={`t3d-wrap t3d--${rotateDirection}${className ? ` ${className}` : ""}`}>
      {chars.map((ch, i) => (
        <span
          key={i}
          className="t3d-char"
          style={{ transitionDelay: `${delay(i)}ms` }}
        >
          <span className={`t3d-front${textClassName ? ` ${textClassName}` : ""}`}>
            {ch === " " ? " " : ch}
          </span>
          <span className={`t3d-back${flipTextClassName ? ` ${flipTextClassName}` : ""}`}>
            {((flipChars[i] ?? ch) === " ") ? " " : (flipChars[i] ?? ch)}
          </span>
        </span>
      ))}
    </span>
  );
}
