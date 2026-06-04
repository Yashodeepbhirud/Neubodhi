import Image from "next/image";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function RetrofittingStatementSection({
  line1,
  line2,
  gallery = [],
  image,
  imageAlt = "NMES marine electrification design",
}) {
  const images =
    gallery.length > 0
      ? gallery
      : image
      ? [{ src: image, alt: imageAlt }]
      : [];

  return (
    <section className="w-full bg-[#f8f8ff] pt-12 pb-10 sm:pt-20 sm:pb-16">
      <div className={`${PAGE_SHELL} flex flex-col items-center gap-6 text-center sm:gap-8`}>
        
        {/* Heading */}
        <h2 className="max-w-5xl px-1 font-display text-[24px] font-semibold leading-[1.15] text-[#1b1b1b] sm:px-0 sm:text-4xl lg:text-5xl lg:leading-[1.2]">
          {line1}
          <br />
          {line2}
        </h2>

        {/* ✅ SINGLE IMAGE VIEW */}
        {images.length === 1 && (
          <div className="mt-4 w-full max-w-7xl">
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={images[0].src}
                alt={images[0].alt ?? imageAlt}
                fill
                className="object-contain"
              />
            </div>
          </div>
        )}

        {/* ✅ MULTIPLE IMAGES (only if >1) */}
        {images.length > 1 && (
          <div className="mt-2 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {images.map((item, index) => (
              <div
                key={item.src ?? index}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#e8e8ef]"
              >
                <Image
                  src={item.src}
                  alt={item.alt ?? imageAlt}
                  fill
                 className="object-contain"
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}