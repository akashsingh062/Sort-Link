import connectDB from "@/lib/mongodb";
import { NextResponse } from "next/server";
import Link from "@/lib/models/Link";

const SLUG_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const SLUG_LENGTH = 6;
const MAX_RETRIES = 5;

function generateRandomSlug() {
  return Array.from({ length: SLUG_LENGTH }, () =>
    SLUG_CHARS[Math.floor(Math.random() * SLUG_CHARS.length)]
  ).join("");
}

// Basic URL validation (server-side guard)
function isValidUrl(str) {
  try {
    const { protocol } = new URL(str);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

// Validate a custom slug: alphanumeric + hyphens only, 3–50 chars
function isValidSlug(slug) {
  return /^[a-zA-Z0-9-]{3,50}$/.test(slug);
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const { url } = body;
    let slug = body.customSlug?.trim().toLowerCase() || null;

    // ── Input validation ──────────────────────────────────────
    if (!url?.trim()) {
      return NextResponse.json({ error: "URL is required." }, { status: 400 });
    }
    if (!isValidUrl(url.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid URL starting with http:// or https://" },
        { status: 400 }
      );
    }
    if (slug && !isValidSlug(slug)) {
      return NextResponse.json(
        { error: "Custom slug must be 3–50 characters and contain only letters, numbers, or hyphens." },
        { status: 400 }
      );
    }

    // ── Duplicate URL check ───────────────────────────────────
    const existingLink = await Link.findOne({ url: url.trim() }).lean();
    if (existingLink) {
      return NextResponse.json({ newLink: existingLink, existed: true }, { status: 200 });
    }

    // ── Slug handling ─────────────────────────────────────────
    if (slug) {
      const taken = await Link.exists({ customSlug: slug });
      if (taken) {
        return NextResponse.json(
          { error: `The slug "${slug}" is already taken. Please choose another.` },
          { status: 409 }
        );
      }
    } else {
      // Generate a unique random slug (retry up to MAX_RETRIES times)
      let attempts = 0;
      while (attempts < MAX_RETRIES) {
        const candidate = generateRandomSlug();
        const taken = await Link.exists({ customSlug: candidate });
        if (!taken) { slug = candidate; break; }
        attempts++;
      }
      if (!slug) {
        return NextResponse.json(
          { error: "Could not generate a unique slug. Please try again." },
          { status: 500 }
        );
      }
    }

    // ── Create & return ───────────────────────────────────────
    const newLink = await Link.create({ url: url.trim(), customSlug: slug });
    return NextResponse.json({ newLink }, { status: 201 });

  } catch (error) {
    // Handle MongoDB duplicate key race condition (unique index violation)
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "That slug was just taken. Please try again." },
        { status: 409 }
      );
    }
    console.error("Error generating link:", error);
    return NextResponse.json({ error: "Failed to generate link." }, { status: 500 });
  }
}