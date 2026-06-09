import Image from "next/image";
import clsx from "clsx";

const LOGO_ASSETS = {
  full: {
    src: "/images/shared/NeuBodhi-logo.svg",
    width: 180,
    height: 58,
    defaultClassName: "h-9 w-auto sm:h-10",
  },
};

export default function BrandLogo({
  variant = "full",
  className,
  priority = false,
  inverted = false,
}) {
  const asset = LOGO_ASSETS[variant] ?? LOGO_ASSETS.full;

  return (
    <Image
      src={asset.src}
      alt="NeuBodhi"
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={clsx(
        asset.defaultClassName,
        "shrink-0",
        inverted && "brightness-0 invert",
        className,
      )}
    />
  );
}
