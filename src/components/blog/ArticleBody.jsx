/**
 * @param {{ blocks: Array<{ type: string, text: string }> }} props
 */
export default function ArticleBody({ blocks }) {
  return (
    <div className="prose-neubodhi space-y-4">
      {blocks.map((block) => {
        if (block.type === "h2") {
          return (
            <h2
              key={block.text}
              className="mt-8 font-display text-2xl font-semibold text-zinc-900 first:mt-0 sm:text-3xl"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3
              key={block.text}
              className="mt-6 font-display text-xl font-semibold text-zinc-900"
            >
              {block.text}
            </h3>
          );
        }
        return (
          <p
            key={block.text.slice(0, 48)}
            className="font-body text-base leading-relaxed text-neutral-600 sm:text-lg"
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
