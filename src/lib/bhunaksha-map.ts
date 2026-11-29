export const DEFAULT_BHUNAKSHA_LOCATION = {
  districtId: '02',
  tehsilId: '37',
  villageId: '011601',
} as const;

const { districtId, tehsilId, villageId } = DEFAULT_BHUNAKSHA_LOCATION;
export const DEFAULT_BHUNAKSHA_GIS_CODE = districtId + tehsilId + villageId;

export function bhunakshaCanvasUrl(gisCode: string, plot: string) {
  const params = new URLSearchParams({ view: 'canvas', gisCode, plot });
  return `/api/bhunaksha/viewer?${params}`;
}
