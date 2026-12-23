import { RegionsClient } from "@/components/regions/RegionsClient";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getRegionForecasts } from "@/lib/api/forecast";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "전국 벚꽃 개화 현황",
  description:
    "서울, 부산, 제주 등 전국 16개 지역의 벚꽃 개화 시기와 만개 날짜를 한눈에 비교하세요. AI 예측과 기상청 데이터를 함께 제공합니다.",
  path: "/regions",
});

// Vercel Cron으로 하루 1회 AI 예측 갱신 → 24시간 간격으로 재생성
export const revalidate = 86400;

export default async function RegionsPage() {
  const { regions, predictions, updatedAt } = await getRegionForecasts();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "홈", path: "" },
          { name: "전국 개화 현황", path: "/regions" },
        ]}
      />
      <RegionsClient
        regions={regions}
        predictions={predictions}
        updatedAt={updatedAt}
      />
    </>
  );
}
