import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabaseClient";

export async function GET(req) {
  try {
    // ✅ Get email from query params
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // ✅ Fetch Categories + Items
    const { data, error } = await supabase
      .from("Category")
      .select(`
        id,
        name,
        CategoryItems (
          id,
          category_id,
          name,
          cost,
          note,
          image,
          url,
          icon,
          color,
          created_at
        )
      `)
      .eq("created_by", email);

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    // ✅ Transform to flat expenseData
    const expenses = data.flatMap((category) =>
      (category.CategoryItems || []).map((item) => ({
        id: item.id,
        category_id: item.category_id,
        category_name: category.name,
        name: item.name,
        cost: item.cost,
        note: item.note,
        image: item.image,
        url: item.url,
        icon: item.icon,
        color: item.color,
        created_at: item.created_at,
      }))
    );

    // ✅ Sort latest first
    const sortedExpenses = expenses.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    return NextResponse.json(sortedExpenses);
  } catch (err) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
