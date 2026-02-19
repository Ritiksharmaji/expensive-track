import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabaseClient";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("Category")
      .select("*, CategoryItems(*)")
      .eq("created_by", email) // ✅ FIXED
      .order("id", { ascending: false });

    if (error) {
      console.log("Supabase Error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (err) {
    console.log("API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
