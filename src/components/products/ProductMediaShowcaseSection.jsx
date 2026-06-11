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
            "w-full px-2 text-center sm:px-0",
            titleClassName ??
              "max-w-[1011px] font-['Exo_2'] text-4xl font-light leading-tight text-zinc-900 sm:text-6xl sm:leading-tight lg:text-9xl lg:leading-[185.6px]",
          )}
        >
          {title}
        </h2>

        {captionAbove ? captionNode : null}

     <div className="relative mt-2 h-[200px] w-full overflow-hidden max-w-[1320px] sm:mt-4 sm:h-[560px] lg:h-[700px] rounded-3xl">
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
