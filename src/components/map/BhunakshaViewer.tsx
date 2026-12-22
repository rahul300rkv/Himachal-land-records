'use client';

import 'leaflet/dist/leaflet.css';
import { Layers, LoaderCircle, Maximize2, Minimize2, MapPinned, Share2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { bhunakshaCanvasUrl } from '@/lib/bhunaksha-map';

export type ViewerState = 'loading' | 'ready' | 'error' | 'plot-found' | 'plot-unavailable';
type Props = {
  gisCode: string;
  plot: string;
  attribution?: string;
  onShare?: () => void | Promise<void>;
  onStateChange?: (state: ViewerState) => void;
};
type Extent = { xmin: number; ymin: number; xmax: number; ymax: number };
type SelectedPlot = { minx: number; miny: number; maxx: number; maxy: number; id: string; kide: string };
type WebkitEl  = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type WebkitDoc = Document   & { webkitExitFullscreen?: () => void; webkitFullscreenElement?: Element | null };

function utm43ToLatLng(easting: number, northing: number): [number, number] {
  const a = 6378137; const eccSquared = 0.00669438; const k0 = 0.9996;
  const x = easting - 500000; const y = northing;
  const eccPrimeSquared = eccSquared / (1 - eccSquared);
  const m = y / k0; const mu = m / (a * (1 - eccSquared / 4 - 3 * eccSquared ** 2 / 64 - 5 * eccSquared ** 3 / 256));
  const e1 = (1 - Math.sqrt(1 - eccSquared)) / (1 + Math.sqrt(1 - eccSquared));
  const phi1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 ** 2 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu) + 151 * e1 ** 3 / 96 * Math.sin(6 * mu);
  const n1 = a / Math.sqrt(1 - eccSquared * Math.sin(phi1) ** 2); const t1 = Math.tan(phi1) ** 2; const c1 = eccPrimeSquared * Math.cos(phi1) ** 2;
  const r1 = a * (1 - eccSquared) / (1 - eccSquared * Math.sin(phi1) ** 2) ** 1.5; const d = x / (n1 * k0);
  const lat = phi1 - (n1 * Math.tan(phi1) / r1) * (d ** 2 / 2 - (5 + 3 * t1 + 10 * c1 - 4 * c1 ** 2 - 9 * eccPrimeSquared) * d ** 4 / 24 + (61 + 90 * t1 + 298 * c1 + 45 * t1 ** 2 - 252 * eccPrimeSquared - 3 * c1 ** 2) * d ** 6 / 720);
  const lon = (75 * Math.PI / 180) + (d - (1 + 2 * t1 + c1) * d ** 3 / 6 + (5 - 2 * c1 + 28 * t1 - 3 * c1 ** 2 + 8 * eccPrimeSquared + 24 * t1 ** 2) * d ** 5 / 120) / Math.cos(phi1);
  return [lat * 180 / Math.PI, lon * 180 / Math.PI];
}

function latLngToUtm43(lat: number, lon: number): [number, number] {
  const a = 6378137; const eccSquared = 0.00669438; const k0 = 0.9996;
  const latRad = lat * Math.PI / 180; const lonRad = lon * Math.PI / 180; const lonOrigin = 75 * Math.PI / 180;
  const eccPrimeSquared = eccSquared / (1 - eccSquared); const n = a / Math.sqrt(1 - eccSquared * Math.sin(latRad) ** 2);
  const t = Math.tan(latRad) ** 2; const c = eccPrimeSquared * Math.cos(latRad) ** 2; const A = Math.cos(latRad) * (lonRad - lonOrigin);
  const m = a * ((1 - eccSquared / 4 - 3 * eccSquared ** 2 / 64 - 5 * eccSquared ** 3 / 256) * latRad - (3 * eccSquared / 8 + 3 * eccSquared ** 2 / 32 + 45 * eccSquared ** 3 / 1024) * Math.sin(2 * latRad) + (15 * eccSquared ** 2 / 256 + 45 * eccSquared ** 3 / 1024) * Math.sin(4 * latRad) - 35 * eccSquared ** 3 / 3072 * Math.sin(6 * latRad));
  const easting = k0 * n * (A + (1 - t + c) * A ** 3 / 6 + (5 - 18 * t + t ** 2 + 72 * c - 58 * eccPrimeSquared) * A ** 5 / 120) + 500000;
  const northing = k0 * (m + n * Math.tan(latRad) * (A ** 2 / 2 + (5 - t + 9 * c + 4 * c ** 2) * A ** 4 / 24 + (61 - 58 * t + t ** 2 + 600 * c - 330 * eccPrimeSquared) * A ** 6 / 720));
  return [easting, northing];
}

export function BhunakshaViewer({ gisCode, plot, attribution, onShare, onStateChange }: Props) {
  const t = useTranslations('MapExplorer');
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef   = useRef<HTMLDivElement>(null);

  // keep live Leaflet objects in refs — never in state
  const mapRef        = useRef<import('leaflet').Map | null>(null);
  const satLayerRef   = useRef<import('leaflet').Layer | null>(null);
  const baseLayerRef  = useRef<import('leaflet').Layer | null>(null);
  const villageLayerRef = useRef<import('leaflet').GridLayer | null>(null);
  const selectedLayerRef = useRef<import('leaflet').GridLayer | null>(null);
  const viewRef       = useRef<{ center: [number, number]; zoom: number } | null>(null);
  const LRef          = useRef<typeof import('leaflet') | null>(null);

  const [state,        setState]        = useState<'loading' | 'ready' | 'error'>('loading');
  const [layerWarning, setLayerWarning] = useState<'basemap' | 'cadastral' | 'satellite' | null>(null);
  const [showOtherParcels, setShowOtherParcels] = useState(true);
  const [showSelectedParcel, setShowSelectedParcel] = useState(true);
  const [retryKey, setRetryKey] = useState(0);
  const [satellite,    setSatellite]    = useState(false);
  const [cadastralOpacity, setCadastralOpacity] = useState(80);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false);
  const isFullscreen = nativeFullscreen || fallbackFullscreen;

  /* ─── fullscreen API ─────────────────────────────────────────────── */
  function enterFullscreen() {
    const el = wrapperRef.current as WebkitEl | null;
    if (!el) return;
    if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => setFallbackFullscreen(true));
    } else if (el.webkitRequestFullscreen) {
      try {
        const result = el.webkitRequestFullscreen();
        if (result && typeof (result as Promise<void>).catch === 'function') {
          void (result as Promise<void>).catch(() => setFallbackFullscreen(true));
        }
      } catch {
        setFallbackFullscreen(true);
      }
    } else {
      setFallbackFullscreen(true);
    }
  }
  function exitFullscreen() {
    if (fallbackFullscreen) {
      setFallbackFullscreen(false);
      return;
    }
    const doc = document as WebkitDoc;
    if (doc.exitFullscreen)              void doc.exitFullscreen();
    else if (doc.webkitExitFullscreen)   doc.webkitExitFullscreen();
  }
  function toggleFullscreen() { isFullscreen ? exitFullscreen() : enterFullscreen(); }

  useEffect(() => {
    function onFsChange() {
      const doc  = document as WebkitDoc;
      const fsEl = doc.fullscreenElement ?? doc.webkitFullscreenElement;
      setNativeFullscreen(fsEl === wrapperRef.current);
    }
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  useEffect(() => {
    if (!fallbackFullscreen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setFallbackFullscreen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [fallbackFullscreen]);

  /* ─── keyboard shortcut F ────────────────────────────────────────── */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'f' && e.key !== 'F') return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const active = document.activeElement;
      if (active?.closest('input, textarea, select, button, a, [contenteditable="true"], [role="textbox"]')) return;
      e.preventDefault();
      isFullscreen ? exitFullscreen() : enterFullscreen();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  /* ─── ResizeObserver keeps canvas sized correctly ────────────────── */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(() => mapRef.current?.invalidateSize({ animate: false }));
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  /* ─── satellite toggle: imperatively add/remove layer, NO map rebuild */
  useEffect(() => {
    const map = mapRef.current;
    const L   = LRef.current;
    if (!map || !L) return;

    if (satellite) {
      if (baseLayerRef.current && map.hasLayer(baseLayerRef.current)) {
        map.removeLayer(baseLayerRef.current);
      }
      if (satLayerRef.current && map.hasLayer(satLayerRef.current)) {
        map.removeLayer(satLayerRef.current);
        satLayerRef.current = null;
      }
      let errorCount = 0;
      let switchedToFallback = false;
      const primary = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxNativeZoom: 18, maxZoom: 21, zIndex: 1 },
      );
      primary.on('tileerror', () => {
        if (switchedToFallback) return;
        errorCount += 1;
        if (errorCount >= 3) {
          switchedToFallback = true;
          if (map.hasLayer(primary)) map.removeLayer(primary);
          const fallback = L.tileLayer(
            'https://bhuvan-ras2.nrsc.gov.in/tilecache/tilecache.py/1.0.0/bhuvan_imagery2/{z}/{x}/{y}.jpg',
            { maxZoom: 22, zIndex: 1 },
          );
          fallback.on('tileerror', () => setLayerWarning('satellite'));
          fallback.addTo(map);
          satLayerRef.current = fallback;
        }
      });
      primary.addTo(map);
      satLayerRef.current = primary;
    } else {
      if (satLayerRef.current && map.hasLayer(satLayerRef.current)) {
        map.removeLayer(satLayerRef.current);
        satLayerRef.current = null;
      }
      if (baseLayerRef.current && !map.hasLayer(baseLayerRef.current)) {
        baseLayerRef.current.addTo(map);
      }
    }
  }, [satellite]);

  /* ─── cadastral opacity: keep official parcel layers adjustable ──── */
  useEffect(() => {
    const opacity = cadastralOpacity / 100;
    villageLayerRef.current?.setOpacity(showOtherParcels ? opacity * 0.85 : 0);
    selectedLayerRef.current?.setOpacity(showSelectedParcel ? opacity : 0);
  }, [cadastralOpacity, showOtherParcels, showSelectedParcel]);

  /* ─── map init: runs once per gisCode+plot change ───────────────── */
  useEffect(() => {
    let cancelled = false;

    (async () => {
      onStateChange?.('loading');
      setLayerWarning(null);
      setState('loading');
      try {
        // With no selected village, initialise a useful OSM basemap only.
        // Official cadastral layers are requested only after a valid GIS code exists.
        if (!gisCode) {
          const mod = await import('leaflet');
          const L = ('default' in mod ? mod.default : mod) as typeof import('leaflet');
          if (cancelled || !containerRef.current) return;
          if (mapRef.current) mapRef.current.remove();
          LRef.current = L;
          const map = L.map(containerRef.current, { scrollWheelZoom: false, attributionControl: true });
          mapRef.current = map;
          const baseLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxNativeZoom: 19,
            maxZoom: 21,
            zIndex: 0,
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          });
          baseLayerRef.current = baseLayer;
          baseLayer.on('tileerror', () => { if (!cancelled) setLayerWarning('basemap'); });
          if (!satellite) baseLayer.addTo(map);
          map.setView([31.9, 77.2], 8, { animate: false });
          map.on('moveend', () => {
            if (!containerRef.current || containerRef.current.clientHeight === 0) return;
            const c = map.getCenter();
            viewRef.current = { center: [c.lat, c.lng], zoom: map.getZoom() };
          });
          setState('ready');
          onStateChange?.('ready');
          return;
        }

        const [response, mod] = await Promise.all([
          fetch(bhunakshaCanvasUrl(gisCode, plot)),
          import('leaflet'),
        ]);
        if (!response.ok) throw new Error('viewer');
        const data = await response.json() as {
          extent: Extent;
          selectedPlot?: SelectedPlot | null;
        };

        const L = ('default' in mod ? mod.default : mod) as typeof import('leaflet');
        if (cancelled || !containerRef.current) return;

        // tear down any previous instance
        if (mapRef.current) {
          mapRef.current.remove();
          mapRef.current = null;
        }
        satLayerRef.current = null;
        baseLayerRef.current = null;
        // capture previous view BEFORE clearing the ref (avoids TS "never" error)
        const savedView = viewRef.current;
        viewRef.current = null;
        LRef.current = L;

        let { xmin, ymin, xmax, ymax } = data.extent;
        if (data.selectedPlot) {
          const plotW  = Math.max(1, data.selectedPlot.maxx - data.selectedPlot.minx);
          const plotH  = Math.max(1, data.selectedPlot.maxy - data.selectedPlot.miny);
          const viewW  = Math.max(620, plotW * 40);
          const viewH  = Math.max(485, plotH * 28);
          const cx     = (data.selectedPlot.minx + data.selectedPlot.maxx) / 2;
          const cy     = (data.selectedPlot.miny + data.selectedPlot.maxy) / 2;
          xmin = cx - viewW / 2; xmax = cx + viewW / 2;
          ymin = cy - viewH / 2; ymax = cy + viewH / 2;
        }

        const defaultCenter: [number, number] = [31.9, 77.2];
        const map = L.map(containerRef.current, {
          scrollWheelZoom: false,
          attributionControl: true,
        });
        mapRef.current = map;

        // Separate display panes keep the official WMS geometry intact while making
        // the visual hierarchy readable over both OSM and satellite imagery.
        const createDisplayPane = (name: string, zIndex: number, opacity: number, filter: string) => {
          const pane = map.createPane(name);
          pane.style.zIndex = String(zIndex);
          pane.style.pointerEvents = 'none';
          pane.style.opacity = String(opacity);
          pane.style.filter = filter;
          pane.style.transform = 'translate(-15px, -21px)';
          pane.style.willChange = 'transform';
          return pane;
        };

        // Other village parcels: light sky-blue boundaries with no grey wash.
        // The official raster remains transparent outside its boundary pixels.
        createDisplayPane(
          'villageParcelPane',
          430,
          0.78,
          'brightness(0) saturate(100%) invert(65%) sepia(33%) saturate(1123%) hue-rotate(155deg) brightness(91%) contrast(89%)',
        );
        // Selected Khasra: recolour the official raster pixels toward plum
        // and keep the layer above both OSM and satellite imagery.
        createDisplayPane(
          'selectedKhasraPane',
          470,
          0.82,
          'brightness(0) saturate(100%) invert(31%) sepia(29%) saturate(1350%) hue-rotate(284deg) brightness(108%) contrast(95%) drop-shadow(0 0 1.5px #7b3f78) drop-shadow(0 0 3px rgba(123,63,120,0.62))',
        );

        const sw = utm43ToLatLng(xmin, ymin);
        const ne = utm43ToLatLng(xmax, ymax);

        const createWmsGrid = (
          style: string,
          layerName: string,
          extra: Record<string, string>,
          opacity: number,
          paneName: string,
        ) => {
          const Grid = L.GridLayer.extend({
            createTile(
              this: L.GridLayer & { _map: import('leaflet').Map },
              coords: { x: number; y: number; z: number },
              done: (err?: Error | null, tile?: HTMLElement) => void,
            ) {
              const size = 282;
              const nw = this._map.unproject(L.point(coords.x * size,       coords.y * size),       coords.z);
              const se = this._map.unproject(L.point((coords.x + 1) * size, (coords.y + 1) * size), coords.z);
              const [mnx, may] = latLngToUtm43(nw.lat, nw.lng);
              const [mxx, mny] = latLngToUtm43(se.lat, se.lng);
              const params = new URLSearchParams({
                REQUEST: 'GetMap',
                SERVICE: 'WMS',
                VERSION: '1.3.0',
                FORMAT: 'image/png',
                STYLES: style,
                TRANSPARENT: 'TRUE',
                LAYERS: layerName,
                CRS: 'EPSG:32643',
                FORMAT_OPTIONS: 'dpi:99',
                WIDTH: String(size),
                HEIGHT: String(size),
                BBOX: `${mnx},${mny},${mxx},${may}`,
                ...extra,
              });
              const tile = document.createElement('img');
              tile.alt = '';
              tile.width = size;
              tile.height = size;
              tile.onload  = () => done(null, tile);
              tile.onerror = () => done(new Error('WMS tile failed'), tile);
              tile.src = `https://bhunakshahp.nic.in/bhunakshaserver/WMS/tile?${params}`;
              return tile;
            },
          });
          const C = Grid as unknown as new (o: L.GridLayerOptions) => L.GridLayer;
          return new C({
            tileSize: 282,
            opacity,
            updateWhenZooming: false,
            updateWhenIdle: true,
            keepBuffer: 2,
            pane: paneName,
          });
        };

        // OpenStreetMap raster basemap. Keep it as a normal Leaflet layer so
        // the official BhuNaksha WMS layers remain stable above it.
        const baseLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxNativeZoom: 19,
          maxZoom: 21,
          zIndex: 0,
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        });
        baseLayerRef.current = baseLayer;
        baseLayer.on('tileerror', () => { if (!cancelled) setLayerWarning('basemap'); });

        const villageLayer = createWmsGrid(
          'VILLAGE_MAP',
          'VILLAGE_MAP',
          { transparent: 'true', state: '', gis_code: gisCode, overlay_codes: '' },
          cadastralOpacity / 100 * 0.85,
          'villageParcelPane',
        );
        const selectedLayer = data.selectedPlot
          ? createWmsGrid(
              'PLOT_SELECTION',
              'PLOT_LIST',
              { transparent: 'true', state: '', gis_code: gisCode, overlay_codes: '', plot_id: data.selectedPlot.id },
              cadastralOpacity / 100,
              'selectedKhasraPane',
            )
          : null;

        villageLayerRef.current = villageLayer;
        selectedLayerRef.current = selectedLayer;
        villageLayer.on('tileerror', () => { if (!cancelled) setLayerWarning('cadastral'); });
        selectedLayer?.on('tileerror', () => { if (!cancelled) setLayerWarning('cadastral'); });
        const validPoint = ([lat, lng]: [number, number]) =>
          Number.isFinite(lat) && Number.isFinite(lng) &&
          lat >= 30 && lat <= 34 && lng >= 74 && lng <= 80;
        const validBounds = validPoint(sw) && validPoint(ne) && sw[0] < ne[0] && sw[1] < ne[1];

        // Initial view: always keep a usable Himachal map even if the government
        // service returns an incomplete extent for the default village.
        if (savedView && validPoint(savedView.center)) {
          map.setView(savedView.center, savedView.zoom, { animate: false });
        } else if (data.selectedPlot) {
          const c = utm43ToLatLng(
            (data.selectedPlot.minx + data.selectedPlot.maxx) / 2,
            (data.selectedPlot.miny + data.selectedPlot.maxy) / 2,
          );
          map.setView(validPoint(c) ? c : defaultCenter, validPoint(c) ? 17 : 8, { animate: false });
        } else if (validBounds) {
          map.fitBounds([sw, ne], { padding: [24, 24], maxZoom: 15 });
          // Keep the default village preview close enough for satellite detail.
          // A searched Khasra still uses the tighter plot-specific view above.
          const villageZoom = map.getZoom();
          if (Number.isFinite(villageZoom) && villageZoom < 14) {
            map.setZoom(14, { animate: false });
          }
        } else {
          map.setView(defaultCenter, 8, { animate: false });
        }

        // Attach layers once the camera is set, so no tiles are requested for a temporary viewport.
        if (!satellite) baseLayer.addTo(map);
        villageLayer.addTo(map);
        selectedLayer?.addTo(map);

        map.on('moveend', () => {
          if (!map || !containerRef.current || containerRef.current.clientHeight === 0) return;
          const c = map.getCenter();
          viewRef.current = { center: [c.lat, c.lng], zoom: map.getZoom() };
        });
        // Re-add satellite if it was already enabled
        if (satellite) {
          let errorCount = 0;
          let switchedToFallback = false;
          const satL = L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            { maxNativeZoom: 18, maxZoom: 21, zIndex: 1 },
          );
          satL.on('tileerror', () => {
            if (switchedToFallback) return;
            errorCount += 1;
            if (errorCount >= 3) {
              switchedToFallback = true;
              if (map.hasLayer(satL)) map.removeLayer(satL);
              const fallback = L.tileLayer(
                'https://bhuvan-ras2.nrsc.gov.in/tilecache/tilecache.py/1.0.0/bhuvan_imagery2/{z}/{x}/{y}.jpg',
                { maxZoom: 22, zIndex: 1 },
              );
              fallback.on('tileerror', () => { if (!cancelled) setLayerWarning('satellite'); });
              fallback.addTo(map);
              satLayerRef.current = fallback;
            }
          });
          satL.addTo(map);
          satLayerRef.current = satL;
        }

        setState('ready');
        onStateChange?.(plot ? (data.selectedPlot ? 'plot-found' : 'plot-unavailable') : 'ready');
      } catch {
        if (!cancelled) {
          setState('error');
          onStateChange?.('error');
        }
      }
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      satLayerRef.current = null;
      baseLayerRef.current = null;
      villageLayerRef.current = null;
      selectedLayerRef.current = null;
      viewRef.current = null;
      LRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gisCode, plot, retryKey]);

  /* ─── render ─────────────────────────────────────────────────────── */
  return (
    <div
      ref={wrapperRef}
      className={isFullscreen
        ? 'fixed inset-0 z-[1000] flex h-[100dvh] flex-col overflow-hidden bg-card'
        : 'map-viewer-shell overflow-hidden rounded-2xl border border-border bg-card shadow-sm'}
    >
      {/* top map panel */}
      <div className="flex shrink-0 flex-col gap-3 border-b border-border/70 bg-card px-3 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <MapPinned className="size-4 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="truncate font-semibold">
              {plot ? t('viewer.khasra') + ' ' + plot : t('viewer.villageMap')}
            </p>
            <p className="min-h-4 truncate text-xs text-muted-foreground" title={attribution}>
              {attribution}
            </p>
          </div>
        </div>

        <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
          {onShare && (
            <button
              type="button"
              onClick={() => void onShare()}
              aria-label={t('shareLink')}
              title={t('shareLink')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-background transition-colors hover:bg-muted"
            >
              <Share2 className="size-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSatellite((v) => !v)}
            aria-pressed={satellite}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border bg-background px-3 text-sm font-semibold transition-colors hover:bg-muted"
          >
            <Layers className="size-4" aria-hidden="true" />
            {satellite ? t('viewer.mapOnly') : t('viewer.satellite')}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? t('viewer.exitFullscreen') : t('viewer.fullscreen')}
            aria-keyshortcuts="F"
            title={isFullscreen ? t('viewer.exitFullscreenHint') : t('viewer.fullscreenHint')}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border bg-background transition-colors hover:bg-muted"
          >
            {isFullscreen
              ? <Minimize2 className="size-4" aria-hidden="true" />
              : <Maximize2 className="size-4" aria-hidden="true" />
            }
          </button>
        </div>
      </div>

      <div className={isFullscreen ? 'relative min-h-0 flex-1' : 'map-viewer-canvas relative h-[clamp(360px,55svh,560px)] sm:h-[480px]'}>
        <div
          ref={containerRef}
          role="region"
          aria-label={t('viewer.mapLabel')}
          className="absolute inset-0 bg-muted/30"
        />
        <div className="absolute inset-x-3 top-3 z-[1000] flex flex-col items-center gap-2 text-center text-sm">
          {state !== 'ready' && (
            <div role="status" className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-lg border bg-card px-3 py-2 text-muted-foreground shadow-sm">
              {state === 'loading'
                ? <><LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden="true" /> {t('viewer.loading')}</>
                : <><span>{t('viewer.error')}</span><button type="button" onClick={() => setRetryKey((value) => value + 1)} className="rounded-md border px-3 py-1.5 font-semibold text-foreground hover:bg-muted">{t('viewer.retry')}</button></>}
            </div>
          )}
          {state === 'ready' && layerWarning && (
            <div role="status" className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-lg border bg-card/95 px-3 py-2 text-muted-foreground shadow-sm">
              <span>{t(`viewer.layerWarnings.${layerWarning}`)}</span>
              <button type="button" onClick={() => setRetryKey((value) => value + 1)} className="rounded-md border px-3 py-1.5 font-semibold text-foreground hover:bg-muted">{t('viewer.retry')}</button>
            </div>
          )}
        </div>
      </div>

      {/* controls below the map */}
      <div role="group" aria-label={t('viewer.layerControls')} className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-card px-3 py-2.5 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {gisCode && <>
            <label className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
              <input type="checkbox" checked={showSelectedParcel} onChange={(event) => setShowSelectedParcel(event.target.checked)} disabled={!plot} className="size-4 accent-primary" />
              <span className="h-0.5 w-5 rounded-full bg-[#7b3f78]" aria-hidden="true" />
              {t('viewer.selectedParcel')}
            </label>
            <label className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
              <input type="checkbox" checked={showOtherParcels} onChange={(event) => setShowOtherParcels(event.target.checked)} className="size-4 accent-primary" />
              <span className="h-0.5 w-5 rounded-full bg-[#4aaec4]" aria-hidden="true" />
              {t('viewer.otherParcels')}
            </label>
          </>}
          {gisCode && <label className="inline-flex min-h-11 items-center gap-2 border-l border-border/70 pl-3 font-semibold">
            <span>{t('viewer.opacity')}</span>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              value={cadastralOpacity}
              onChange={(event) => setCadastralOpacity(Number(event.target.value))}
              aria-label={t('viewer.opacity')}
              className="h-8 w-24 touch-manipulation accent-primary"
            />
            <output>{cadastralOpacity}%</output>
          </label>}
        </div>
      </div>

    </div>
  );
}