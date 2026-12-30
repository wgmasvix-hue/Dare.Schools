import type { Metadata } from "next";
import Bookshelf from "./bookshelf";

export const metadata: Metadata = {
  title: "My bookshelf",
  description: "Books you have saved on this device.",
  alternates: { canonical: "/bookshelf" },
};

export default function BookshelfPage() {
  return <Bookshelf />;
}
