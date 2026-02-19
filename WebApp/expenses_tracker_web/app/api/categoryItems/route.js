import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabaseClient";

// GET: fetch all items for a category
export async function GET(req) {
  try {
    const url = new URL(req.url);
    const categoryId = url.searchParams.get("categoryId");

    if (!categoryId) return NextResponse.json({ error: "Missing categoryId" }, { status: 400 });

    const { data, error } = await supabase
      .from("CategoryItems")
      .select("*")
      .eq("category_id", categoryId);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// POST: create a new item
export async function POST(req) {
  try {
    const body = await req.json();
    const { name, cost, category_id, note, imageBase64 } = body;

    if (!name || !cost || !category_id)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    let fileUrl = null;
    if (imageBase64) {
      const fileName = `${Date.now()}.png`;
      const imageBuffer = Buffer.from(imageBase64, "base64");

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(fileName, imageBuffer, { contentType: "image/png" });

      if (uploadError) throw uploadError;

      fileUrl = `https://wlrxucipmiememrosjfs.supabase.co/storage/v1/object/public/images/${fileName}`;
    }

    const { data, error: insertError } = await supabase
      .from("CategoryItems")
      .insert([{ name, cost, note: note || "", image: fileUrl, category_id }])
      .select();

    if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 });

    return NextResponse.json({ data: data[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// PUT: update an existing item
export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, name, cost, note, imageBase64 } = body;

    if (!id) return NextResponse.json({ error: "Missing item ID" }, { status: 400 });

    let fileUrl;
    if (imageBase64) {
      const fileName = `${Date.now()}.png`;
      const imageBuffer = Buffer.from(imageBase64, "base64");

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(fileName, imageBuffer, { contentType: "image/png" });

      if (uploadError) throw uploadError;

      fileUrl = `https://wlrxucipmiememrosjfs.supabase.co/storage/v1/object/public/images/${fileName}`;
    }

    const { data, error } = await supabase
      .from("CategoryItems")
      .update({ name, cost, note, ...(fileUrl && { image: fileUrl }) })
      .eq("id", id)
      .select();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json({ data: data[0] });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    const categoryId = url.searchParams.get("categoryId");
    console.log("delete request received with id:", id, "and categoryId:", categoryId);
    // Delete a single item by id
    if (id) {
      const { data, error } = await supabase
        .from("CategoryItems")
        .delete()
        .eq("id", id)
        .select();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      return NextResponse.json({ data: data[0] });
    }

    // Delete all items by category_id
    if (categoryId) {
      const { data, error } = await supabase
        .from("CategoryItems")
        .delete()
        .eq("category_id", categoryId)
        .select();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });

      return NextResponse.json({
        message: `Deleted ${data.length} items for category ${categoryId}`,
        data,
      });
    }

    // If neither id nor categoryId is provided
    return NextResponse.json(
      { error: "Missing 'id' or 'categoryId' query parameter" },
      { status: 400 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}