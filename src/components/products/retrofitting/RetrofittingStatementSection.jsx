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
        <h2 className="max-w-5xl px-1 font-display text-[24px] font-semibold leading-[1.15] text-[#1b1b1b] sm:px-0 sm:text-4xl lg:text-5xl lg:leading-[1.2]">
          {line1}
          <br />
          {line2}
        </h2>

        {images.length > 0 ? (
          <div className="mt-2 grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {images.map((item, index) => (
              <div
                key={item.src ?? index}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#e8e8ef] sm:aspect-[3/4]"
              >
                <Image
                  src={item.src}
                  alt={item.alt ?? imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="mt-2 grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
            aria-hidden
          >
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="flex aspect-[4/5] items-center justify-center rounded-2xl border border-dashed border-[#c8c8d4] bg-[#ececf4] px-4 sm:aspect-[3/4]"
              >
                <p className="font-body text-xs font-light text-[#808080] sm:text-sm">
                  Gallery {slot + 1} — add paths in{" "}
                  <code className="text-[#1b1b1b]">nmesStatement.gallery</code>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
