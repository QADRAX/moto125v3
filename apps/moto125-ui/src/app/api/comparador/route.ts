import { NextResponse } from "next/server";
import type { CompareMoto } from "@moto125/ui";
import { getCompareCatalog } from "@/server/compareMotos";
import { getMirrorState } from "@/server/dataMirror";

/** The dialog already shows that it is loading, and browsers keep the answer. */
const MEASURE_WAIT_MS = 8000;

/** Motos for the comparator picker, without the figures it does not show. */
export async function GET() {
  const catalog = await getCompareCatalog(
    await getMirrorState(),
    MEASURE_WAIT_MS,
  );
  const motos = catalog.map(
    (moto): CompareMoto => ({
      ...moto,
      specs: {},
      test: moto.test && { slug: moto.test.slug, shared: moto.test.shared },
    }),
  );
  return NextResponse.json(motos, {
    headers: { "Cache-Control": "public, max-age=300" },
  });
}
