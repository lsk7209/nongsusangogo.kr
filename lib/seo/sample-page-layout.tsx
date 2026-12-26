import type { Metadata } from "next";
import { getOptionalDatabase } from "@/lib/content/db-pages";
import { createDatabase } from "@/lib/db/client";
import { isPublicLaunchAllowedForDb } from "@/lib/gates/public-launch";

// Sample price and keyword pages stay out of search until the launch gates pass.
export async function generateMetadata(): Promise<Metadata> {
  const launched = await isPublicLaunchAllowedForDb(
    getOptionalDatabase(createDatabase),
  );
  return launched ? {} : { robots: { index: false, follow: true } };
}

export default function SamplePageLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
