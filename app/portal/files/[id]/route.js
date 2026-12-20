import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Opens a material. Access is decided by the database: the row is only returned if Row Level
 * Security says this user may see it (enrolled in that course, not expired, published...).
 * Files then get a 60-second signed URL from the private bucket, whose own policy repeats the check.
 */
export async function GET(request, { params }) {
  const { id } = await params;
  if (!UUID.test(id)) return new NextResponse("Not found", { status: 404 });

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL("/portal/login", request.url));

  const { data: material } = await supabase
    .from("materials")
    .select("storage_path, external_url")
    .eq("id", id)
    .maybeSingle();
  if (!material) return new NextResponse("Not found", { status: 404 });

  let target = null;
  if (material.storage_path) {
    const { data, error } = await supabase.storage.from("materials").createSignedUrl(material.storage_path, 60);
    if (!error) target = data?.signedUrl;
  } else if (material.external_url && /^https?:\/\//i.test(material.external_url)) {
    target = material.external_url;
  }
  if (!target) return new NextResponse("Not found", { status: 404 });

  const res = NextResponse.redirect(target);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}
