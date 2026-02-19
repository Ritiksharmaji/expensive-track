import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabaseClient";

// ✅ Read categories for a user
export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

    const { data, error } = await supabase
      .from("Category")
      .select("*, CategoryItems(*)")
      .eq("created_by", email)
      .order("id", { ascending: false });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Create a new budget
export async function PUT(req) {
  try {
    const { name, assigned_budget, icon, created_by } = await req.json();

    if (!name || !assigned_budget || !created_by)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const { data, error } = await supabase
      .from("Category")
      .insert([{ name, assigned_budget, icon, created_by }])
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data: data[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Update a budget
export async function PATCH(req) {
  try {
    const { id, name, assigned_budget, icon } = await req.json();

    if (!id) return NextResponse.json({ error: "Missing category ID" }, { status: 400 });

    const { data, error } = await supabase
      .from("Category")
      .update({ name, assigned_budget, icon })
      .eq("id", id)
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data: data[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Delete a budget
export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Missing category ID" }, { status: 400 });

    const { data, error } = await supabase
      .from("Category")
      .delete()
      .eq("id", id)
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data: data[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
