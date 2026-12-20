import { NextResponse } from "next/server";
import { getMirrorState } from "@/server/dataMirror";
import { cutoutSources, motoCutout } from "@/server/motoCutout";
import { QueueFullError } from "@/server/taskQueue";

/** Photo of a moto without background. `?v=` only busts the browser cache. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const state = await getMirrorState();
  const moto = state?.data?.motos?.find((m) => m.moto125Id === id);
  const urls = moto ? cutoutSources(moto) : [];
  if (!moto || !urls.length) return new NextResponse(null, { status: 404 });

  try {
    const photo = await motoCutout(id, urls);
    return new NextResponse(new Uint8Array(photo), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    // Busy is expected under load; the original photo does meanwhile.
    if (!(error instanceof QueueFullError))
      console.error("[moto cutout]", id, error);
    return NextResponse.redirect(urls[0]!, {
      status: 302,
      headers: { "Cache-Control": "public, max-age=60" },
    });
  }
}
