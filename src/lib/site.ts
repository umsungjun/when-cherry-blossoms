import type { Metadata } from "next";

export const SITE_URL = "https://when-cherry-blossoms.vercel.app";
export const SITE_NAME = "벚꽃 언제 필까?";

const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

interface PageMetadataInput {
  /** 사이트 이름을 뺀 페이지 제목. 홈은 absolute 로 전체를 넘긴다 */
  title: Metadata["title"];
  description: string;
  path: string;
}

/** openGraph·twitter·canonical 은 레이아웃 값과 합쳐지지 않으므로 페이지마다 전부 채운다 */
export const pageMetadata = ({
  title,
  description,
  path,
}: PageMetadataInput): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: title ?? SITE_NAME,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: "ko_KR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: title ?? SITE_NAME,
    description,
    images: [OG_IMAGE.url],
  },
});
