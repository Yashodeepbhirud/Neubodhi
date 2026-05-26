import Link from "next/link";
import { legal } from "@/data";

export default function LegalPage() {
  return (
    <section className="p-10">
      <h1 className="text-3xl font-bold mb-6">Legal</h1>

      <div className="space-y-4">
        {legal.map((item) => (
          <Link key={item.slug} href={`/legal/${item.slug}`}>
            <div className="p-4 border rounded-lg hover:bg-gray-100">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="text-gray-600">
                {item.description || "Learn more about this policy"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
