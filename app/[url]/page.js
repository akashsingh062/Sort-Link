import { redirect, notFound } from "next/navigation";
import connectDB from "@/lib/mongodb";
import Link from "@/lib/models/Link";

// Tell Next.js this page is always dynamic (never cached)
export const dynamic = "force-dynamic";

export default async function Page({ params }) {
  const slug = (await params).url;

  await connectDB();

  // Atomically increment clicks and get the document back in one query
  const link = await Link.findOneAndUpdate(
    { customSlug: slug },
    { $inc: { clicks: 1 } },
    { new: false, lean: true }   // `false` = return pre-update doc (url is unchanged)
  );

  if (!link) notFound(); // renders Next.js built-in 404 page

  redirect(link.url);
}