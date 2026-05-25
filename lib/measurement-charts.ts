import { fulcrumBrand } from '@/lib/brand';

/** Fulcrum palette for chart series */
export const MEASUREMENT_CHART_COLORS = [
  fulcrumBrand.red,
  fulcrumBrand.blue,
  fulcrumBrand.sky,
  fulcrumBrand.deepBlue,
  fulcrumBrand.redDark,
  fulcrumBrand.grey,
] as const;

export const chartTheme = {
  grid: 'rgba(0, 0, 0, 0.08)',
  axis: fulcrumBrand.grey,
  tooltipBg: '#ffffff',
  tooltipBorder: 'rgba(0, 0, 0, 0.12)',
};
