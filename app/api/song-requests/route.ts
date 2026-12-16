import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const department = String(body.department || "").trim();
    const songTitle = String(body.songTitle || "").trim();
    const artist = String(body.artist || "").trim();
    const dedication = String(body.dedication || "").trim();

    if (!name || !songTitle) {
      return NextResponse.json({ error: "Please provide your name and song title." }, { status: 400 });
    }
    if (name.length > 100 || songTitle.length > 150 || artist.length > 120 || department.length > 120 || dedication.length > 500) {
      return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      return NextResponse.json({ error: "Song requests are not connected yet. Please try again later." }, { status: 503 });
    }

    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await supabase.from("song_requests").insert({
      name, department: department || null, song_title: songTitle,
      artist: artist || null, dedication: dedication || null
    });
    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Song request error:", error);
    return NextResponse.json({ error: "We couldn't submit your request. Please try again." }, { status: 500 });
  }
}
