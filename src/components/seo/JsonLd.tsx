import { FaqItem } from "@/lib/data/faq";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Region } from "@/types/region";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** 메인 페이지: WebSite + FAQPage 구조화 데이터 */
export function HomeJsonLd({ faq }: { faq: FaqItem[] }) {
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description:
            "전국 16곳 벚꽃 개화 시기, 만개 날짜, 꽃비 예보, 벚꽃 명소를 한눈에 확인하세요.",
          inLanguage: "ko",
        }}
      />
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faq.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }}
      />
    </>
  );
}

/** 지역 상세 페이지: TouristAttraction 구조화 데이터 */
export function RegionJsonLd({ region }: { region: Region }) {
  const schema = {
    "@type": "TouristDestination",
    name: `${region.name} 벚꽃 명소`,
    description: `${region.name}(${region.province}) 벚꽃 개화 시기와 추천 명소 정보`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: region.lat,
      longitude: region.lng,
    },
    containsPlace: region.famousSpots.map((spot) => ({
      "@type": "TouristAttraction",
      name: spot.name,
      ...(spot.lat &&
        spot.lng && {
          geo: {
            "@type": "GeoCoordinates",
            latitude: spot.lat,
            longitude: spot.lng,
          },
        }),
      ...(spot.imageUrl && { image: spot.imageUrl }),
    })),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return <JsonLd data={schema} />;
}

/** BreadcrumbList 구조화 데이터 */
export function BreadcrumbJsonLd({
  items,
}: {
  /** path 는 "/regions" 처럼 사이트 주소를 뺀 경로 */
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };

  return <JsonLd data={schema} />;
}
