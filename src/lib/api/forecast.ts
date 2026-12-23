import { REGIONS } from "@/lib/data/regions";
import { enrichRegion } from "@/lib/utils/bloom";
import { getToday } from "@/lib/utils/date";
import { RegionWithStatus } from "@/types/region";

import { getKmaBloomData, getKmaConfirmedIds, mergeKmaData } from "./kma";
import {
  PredictionResult,
  getAIPredictions,
  mergeRegionWithPrediction,
} from "./prediction";

interface RegionForecasts {
  regions: RegionWithStatus[];
  predictions: PredictionResult["data"];
  updatedAt: number;
}

/** 전국 지역에 기상청 날짜와 AI 예측을 합친다. 날짜는 기상청 값을 두고 상태와 남은 일수만 AI 날짜로 계산한다 */
export const getRegionForecasts = async (options?: {
  forceRefresh?: boolean;
}): Promise<RegionForecasts> => {
  const today = getToday();
  const kmaData = await getKmaBloomData(options);
  const merged = mergeKmaData(REGIONS, kmaData);
  const base = merged.map((r) => enrichRegion(r, today));
  const { data: predictions, updatedAt } = await getAIPredictions(base, {
    ...options,
    kmaConfirmedIds: getKmaConfirmedIds(kmaData),
  });

  const regions = merged.map((region, i) => {
    const pred = predictions[region.id];
    if (!pred) return base[i];
    const { bloom, peak, fall } = region;
    return {
      ...enrichRegion(mergeRegionWithPrediction(region, pred), today),
      bloom,
      peak,
      fall,
    };
  });

  return { regions, predictions, updatedAt };
};
