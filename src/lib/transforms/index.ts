import {
  applyReitTn,
  type CheerioPage,
  type TrollSpec,
} from '@/lib/transforms/reit-tn';

export type { TrollSpec };

export type TransformSheetHandler = (
  page: CheerioPage,
  trolls: TrollSpec[]
) => Record<string, unknown>;

const TRANSFORM_SHEETS: Record<string, TransformSheetHandler> = {
  reitTn: applyReitTn,
};

export function applyTransformSheet(
  transformSheet: string | undefined,
  page: CheerioPage,
  trolls: TrollSpec[]
): Record<string, unknown> | undefined {
  if (!transformSheet) return undefined;
  const handler = TRANSFORM_SHEETS[transformSheet];
  if (!handler) return undefined;
  return handler(page, trolls);
}
