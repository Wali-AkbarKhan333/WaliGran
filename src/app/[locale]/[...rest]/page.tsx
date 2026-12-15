import { notFound } from "next/navigation";

/** Sends unknown addresses to the localised not-found page. */
export default function UnknownRoute() {
  notFound();
}
