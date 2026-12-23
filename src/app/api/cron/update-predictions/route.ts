import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

import { getRegionForecasts } from "@/lib/api/forecast";
import { REGIONS } from "@/lib/data/regions";

/**
 * Vercel Cron으로 매일 1회 데이터 갱신
 * 1) 기상청 개화 현황 fetch
 * 2) KMA 데이터 반영 후 AI 예측 갱신
 */
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { predictions, updatedAt } = await getRegionForecasts({
      forceRefresh: true,
    });

    // 캐시 갱신 후 ISR 재검증 트리거
    revalidatePath("/");
    revalidatePath("/regions");
    for (const region of REGIONS) {
      revalidatePath(`/regions/${region.id}`);
    }

    return NextResponse.json({
      success: true,
      regionsPredicted: Object.keys(predictions).length,
      updatedAt: new Date(updatedAt).toISOString(),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("Cron update-predictions failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
