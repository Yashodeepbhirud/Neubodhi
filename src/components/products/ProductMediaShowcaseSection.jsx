import OptimizedImage from "@/components/ui/OptimizedImage";
import { cn } from "@/lib/utils";

export default function ProductMediaShowcaseSection({
  eyebrow,
  title,
  image,
  imageAlt,
  caption,
  captionPosition = "below",
  shellClassName = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20",
  className = "w-full py-10 sm:py-20",
  titleClassName,
  imageClassName = "object-cover object-start",
  imageSizes = "(max-width: 1011px) 100vw, 1011px",
  priority = false,
}) {
  const captionAbove = captionPosition === "above";

  const captionNode = caption ? (
    <p
      className={`${
        captionAbove ? "mt-4 sm:mt-6" : "mt-6"
      } max-w-[1011px] text-center font-body text-lg font-light text-[#808080] lg:text-xl`}
    >
      {caption}
    </p>
  ) : null;

  return (
    <section className={className}>
      <div className={`${shellClassName} flex flex-col items-center`}>
        {eyebrow ? (
          <p className="text-center font-body text-xl font-light leading-[1.45] text-[#808080]">
            {eyebrow}
          </p>
        ) : null}

        <h2
          className={cn(
            "w-full max-w-[1011px] px-2 text-center font-semibold text-3xl font-light leading-[1.15] text-[#1b1b1b] sm:px-0 sm:text-5xl md:text-7xl lg:leading-[1.12]",
            titleClassName
          )}
        >
          {title}
        </h2>

        {captionAbove ? captionNode : null}

        <div className="relative mt-6 h-[220px] w-full overflow-hidden max-w-[1140px] sm:mt-10 sm:h-[480px] lg:h-[600px] rounded-3xl">
          <OptimizedImage
            src={image}
            alt={imageAlt}
            fill
            priority={priority}
            sizes={imageSizes}
            className={imageClassName}
          />
        </div>

        {captionAbove ? null : captionNode}
      </div>
    </section>
  );
}
