import { notFound } from "next/navigation";

/** Legacy /404 URL — render the global not-found UI with a 404 status. */
export default function Legacy404Page() {
  notFound();
}
