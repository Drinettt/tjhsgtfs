import * as THREE from 'three';
import type { GeoFeature, GeoJSON } from '../types';
import { getCountryNameLT } from './lt_countries';

const CANVAS_WIDTH = 4096;
const CANVAS_HEIGHT = 2048;

const COLORS = {
  ocean: '#1a3a5c',
  land: '#2d5a3d',
  landBorder: '#4a8a5a',
  hoverFill: '#4a7a5a',
  hoverBorder: '#7fd4a0',
};

function lonLatToCanvas(lon: number, lat: number): [number, number] {
  const x = ((lon + 180) / 360) * CANVAS_WIDTH;
  const y = ((90 - lat) / 180) * CANVAS_HEIGHT;
  return [x, y];
}

function drawPolygonRing(ctx: CanvasRenderingContext2D, ring: number[][]) {
  if (ring.length < 2) return;
  const [startX, startY] = lonLatToCanvas(ring[0][0], ring[0][1]);
  ctx.moveTo(startX, startY);
  for (let i = 1; i < ring.length; i++) {
    const [x, y] = lonLatToCanvas(ring[i][0], ring[i][1]);
    ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawFeature(ctx: CanvasRenderingContext2D, feature: GeoFeature) {
  const { geometry } = feature;
  ctx.beginPath();
  if (geometry.type === 'Polygon') {
    for (const ring of geometry.coordinates) {
      drawPolygonRing(ctx, ring);
    }
  } else if (geometry.type === 'MultiPolygon') {
    for (const polygon of geometry.coordinates) {
      for (const ring of polygon) {
        drawPolygonRing(ctx, ring);
      }
    }
  }
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function mixColors(colors: string[]): string {
  if (colors.length === 0) return COLORS.land;
  if (colors.length === 1) return colors[0];
  const rgbs = colors.map(hexToRgb);
  const avg = rgbs.reduce(
    (acc, [r, g, b]) => [acc[0] + r, acc[1] + g, acc[2] + b] as [number, number, number],
    [0, 0, 0] as [number, number, number]
  );
  const r = Math.round(avg[0] / colors.length);
  const g = Math.round(avg[1] / colors.length);
  const b = Math.round(avg[2] / colors.length);
  return `rgb(${r},${g},${b})`;
}

function darkenHex(color: string, factor = 0.55): string {
  const [r, g, b] = hexToRgb(color.startsWith('#') ? color : '#3a6647');
  return `rgb(${Math.round(r * factor)},${Math.round(g * factor)},${Math.round(b * factor)})`;
}

function lightenColor(color: string, factor = 1.35): string {
  const [r, g, b] = hexToRgb(color.startsWith('#') ? color : '#3a6647');
  return `rgb(${Math.min(255, Math.round(r * factor))},${Math.min(255, Math.round(g * factor))},${Math.min(255, Math.round(b * factor))})`;
}

function createOceanGradient(ctx: CanvasRenderingContext2D): CanvasGradient {
  const gradient = ctx.createRadialGradient(
    CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 0,
    CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, CANVAS_WIDTH * 0.6
  );
  gradient.addColorStop(0, '#1e4878');
  gradient.addColorStop(0.5, '#163860');
  gradient.addColorStop(1, '#0d2440');
  return gradient;
}

export interface FamilyColorMap {
  [countryId: string]: string[];
}

export class CountryTextureManager {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private texture: THREE.CanvasTexture;
  private geojson: GeoJSON | null = null;
  private hoveredId: string | null = null;
  private familyColors: FamilyColorMap = {};

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = CANVAS_WIDTH;
    this.canvas.height = CANVAS_HEIGHT;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D context');
    this.ctx = ctx;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 16;
    this.drawOcean();
  }

  private drawOcean() {
    this.ctx.fillStyle = createOceanGradient(this.ctx);
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    this.ctx.strokeStyle = 'rgba(60, 130, 210, 0.08)';
    this.ctx.lineWidth = 2;
    for (let i = 0; i <= 12; i++) {
      const y = (i / 12) * CANVAS_HEIGHT;
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(CANVAS_WIDTH, y);
      this.ctx.stroke();
    }
  }

  setGeoJSON(geojson: GeoJSON) {
    this.geojson = geojson;
    this.render();
  }

  setHovered(id: string | null) {
    if (id === this.hoveredId) return;
    this.hoveredId = id;
    this.render();
  }

  setFamilyColors(map: FamilyColorMap) {
    this.familyColors = map;
    this.render();
  }

  setVisited(_ids: string[]) {
    this.render();
  }

  getTexture(): THREE.CanvasTexture {
    return this.texture;
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  private render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    this.drawOcean();

    if (!this.geojson) return;

    ctx.save();

    for (const feature of this.geojson.features) {
      const id = feature.properties.ISO_A3 || feature.properties.NAME;
      const isHovered = id === this.hoveredId;
      const cols = this.familyColors[id] ?? [];
      const isVisited = cols.length > 0;
      const mixed = isVisited ? mixColors(cols) : '';

      drawFeature(ctx, feature);

      if (isHovered) {
        ctx.fillStyle = isVisited ? lightenColor(mixed) : COLORS.hoverFill;
      } else if (isVisited) {
        ctx.fillStyle = mixed;
      } else {
        ctx.fillStyle = COLORS.land;
      }
      ctx.fill();

      if (isHovered) {
        ctx.strokeStyle = COLORS.hoverBorder;
        ctx.lineWidth = 8;
      } else if (isVisited) {
        ctx.strokeStyle = darkenHex(cols[0]);
        ctx.lineWidth = 5;
      } else {
        ctx.strokeStyle = COLORS.landBorder;
        ctx.lineWidth = 2;
      }
      ctx.stroke();
    }

    ctx.restore();
    this.texture.needsUpdate = true;
  }

  dispose() {
    this.texture.dispose();
  }
}

export function pointInPolygon(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function countryAtPoint(
  lon: number,
  lat: number,
  features: GeoFeature[]
): GeoFeature | null {
  for (const feature of features) {
    const { geometry } = feature;
    if (geometry.type === 'Polygon') {
      if (pointInPolygon(lon, lat, geometry.coordinates[0])) {
        return feature;
      }
    } else if (geometry.type === 'MultiPolygon') {
      for (const polygon of geometry.coordinates) {
        if (pointInPolygon(lon, lat, polygon[0])) {
          return feature;
        }
      }
    }
  }
  return null;
}

export function getCountryDisplayName(feature: GeoFeature): string {
  const iso = feature.properties.ISO_A3;
  const english = feature.properties.NAME;
  return getCountryNameLT(iso, english);
}

export async function loadGeoJSON(): Promise<GeoJSON> {
  const url =
    'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson';
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load GeoJSON: ${res.status}`);
  const data = await res.json() as GeoJSON;

  const lithuaniaIndex = data.features.findIndex(f =>
    (f.properties.ISO_A3 === 'LTU' || f.properties.NAME === 'Lithuania')
  );

  if (lithuaniaIndex !== -1) {
    data.features[lithuaniaIndex] = {
      ...data.features[lithuaniaIndex],
      properties: {
        ...data.features[lithuaniaIndex].properties,
        FLAG: '🇱🇹'
      }
    };
  }

  return data;
}
