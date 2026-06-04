export default function ProductGradientHeading({
  eyebrow,
  title,
  shellClassName = "mx-auto w-full max-w-8xl",
  className = "text-center",
  eyebrowClassName = "font-display text-lg text-[#969696] sm:text-2xl",
  titleClassName = "font-display font-semibold text-[clamp(3rem,14vw,10rem)] leading-[0.92] tracking-[-0.02em] bg-[linear-gradient(90deg,#A07DBE_0%,#C07EBE_100%)] bg-clip-text text-transparent",
}) {
  return (
    <div className={`${shellClassName} ${className}`.trim()}>
      {eyebrow ? <p className={eyebrowClassName}>{eyebrow}</p> : null}
      {title ? <h2 className={titleClassName}>{title}</h2> : null}
    </div>
  );
}
