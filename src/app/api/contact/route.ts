import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Messages are appended to a local JSON store at <project>/data/messages.json
const STORE_PATH = path.join(process.cwd(), "data", "messages.json");

interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function appendMessage(entry: ContactMessage): Promise<void> {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  let existing: ContactMessage[] = [];
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed as ContactMessage[];
  } catch {
    // File doesn't exist yet (or is empty) — start a fresh store.
    existing = [];
  }
  existing.push(entry);
  await fs.writeFile(STORE_PATH, JSON.stringify(existing, null, 2), "utf8");
}

export async function GET() {
  return NextResponse.json({ ok: true, service: "contact-api", status: "ready" });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const entry: ContactMessage = {
    name: asTrimmedString(data.name),
    email: asTrimmedString(data.email),
    subject: asTrimmedString(data.subject),
    message: asTrimmedString(data.message),
    receivedAt: new Date().toISOString(),
  };

  // Server-side validation — never trust the client alone.
  if (entry.name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(entry.email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (entry.subject.length < 3) {
    return NextResponse.json(
      { ok: false, error: "Please enter a subject." },
      { status: 400 }
    );
  }
  if (entry.message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Your message should be at least 10 characters." },
      { status: 400 }
    );
  }

  try {
    await appendMessage(entry);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not save your message. Please email me directly." },
      { status: 500 }
    );
  }

  // Success is returned ONLY after the message is actually stored.
  return NextResponse.json({ ok: true });
}
