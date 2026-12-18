import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Private Document",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AyloraContractRedirectPage() {
  redirect("/ar/aylora-contract");
}
