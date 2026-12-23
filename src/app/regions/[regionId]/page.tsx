import { Metadata } from "next";
import { notFound } from "next/navigation";

import { RegionDetailClient } from "@/components/regions/RegionDetailClient";
import { BreadcrumbJsonLd, RegionJsonLd } from "@/components/seo/JsonLd";
import { getRegionForecasts } from "@/lib/api/forecast";
import { REGIONS, getRegionById } from "@/lib/data/regions";
import { pageMetadata } from "@/lib/site";

interface Props {
  params: Promise<{ regionId: string }>;
}

// 기상청 데이터 반영을 위해 24시간마다 재생성
export const revalidate = 86400;

export async function generateStaticParams() {
  return REGIONS.map((r) => ({ regionId: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { regionId } = await params;
  const region = getRegionById(regionId);
  if (!region) return {};

  const spots = region.famousSpots.map((spot) => spot.name).join(", ");

  return pageMetadata({
    title: `${region.name} 벚꽃 개화 시기·명소`,
    description: `${region.name} 벚꽃 개화 시기와 만개 날짜, 낙화 위험도를 확인하세요. ${spots} 등 벚꽃 명소와 주변 날씨도 함께 볼 수 있습니다.`,
    path: `/regions/${regionId}`,
  });
}

export default async function RegionDetailPage({ params }: Props) {
  const { regionId } = await params;
  if (!getRegionById(regionId)) notFound();

  const { regions, predictions } = await getRegionForecasts();
  const region = regions.find((r) => r.id === regionId)!;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "홈", path: "" },
          { name: "전국 개화 현황", path: "/regions" },
          { name: `${region.name} 벚꽃`, path: `/regions/${region.id}` },
        ]}
      />
      <RegionJsonLd region={region} />
      <RegionDetailClient
        region={region}
        aiFall={predictions[region.id]?.fall}
      />
    </>
  );
}
