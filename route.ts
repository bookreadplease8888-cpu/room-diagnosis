import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const SETTINGS_KEY = "admin_password_override";

export async function POST(request: Request) {
  const { current, next } = await request.json();
  const currentPassword = process.env.ADMIN_PASSWORD || "password8424teniSu/";

  const supabase = supabaseAdmin();
  const { data } = await supabase.from("admin_settings").select("value").eq("key", SETTINGS_KEY).maybeSingle();
  const activePassword = data?.value || currentPassword;

  if (current !== activePassword) {
    return NextResponse.json({ error: "現在のパスワードが違います" }, { status: 401 });
  }
  if (!next || String(next).length < 8) {
    return NextResponse.json({ error: "新しいパスワードは8文字以上にしてください" }, { status: 400 });
  }

  const { error } = await supabase.from("admin_settings").upsert({ key: SETTINGS_KEY, value: String(next) }, { onConflict: "key" });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
