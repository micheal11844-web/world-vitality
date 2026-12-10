import { test } from "node:test";
import assert from "node:assert/strict";
import { globeFireWithCameraRing, globeMarkerColors } from "../globe-markers.js";

/**
 * The Globe's markers are small dots that a person has to tell apart at a glance: a heat
 * detection, a heat detection with a public camera near it, a flood event, a camera, and the
 * one that is selected. This checks that no two of them collapse into the same colour, for
 * normal vision and for the three kinds of colour blindness (Machado, Oliveira & Fernandes
 * 2009, full severity), using the distance between colours in CIE Lab space (ΔE; about 2 is
 * the smallest difference an eye can see, and 20 or more reads as clearly different colours).
 */

type Rgb = [number, number, number];

const hexToRgb = (hex: string): Rgb => {
  assert.match(hex, /^#[0-9a-f]{6}$/i, `not a #rrggbb colour: ${hex}`);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;
};
const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c: number) => {
  const v = Math.max(0, Math.min(1, c));
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
};

type Matrix = readonly [
  readonly [number, number, number],
  readonly [number, number, number],
  readonly [number, number, number],
];
const VISION: Record<"normal" | "protan" | "deutan" | "tritan", Matrix> = {
  normal: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  protan: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deutan: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritan: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

const simulate = (rgb: Rgb, matrix: Matrix): Rgb => {
  const linear = rgb.map(toLinear);
  return matrix.map((row) =>
    fromLinear(row[0] * linear[0]! + row[1] * linear[1]! + row[2] * linear[2]!),
  ) as Rgb;
};

const toLab = (rgb: Rgb): Rgb => {
  const [r, g, b] = rgb.map(toLinear) as Rgb;
  const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047;
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
};
const deltaE = (a: Rgb, b: Rgb) => {
  const [la, lb] = [toLab(a), toLab(b)];
  return Math.hypot(la[0] - lb[0], la[1] - lb[1], la[2] - lb[2]);
};

/** The lowest figure the shipped palette scores is about 28 (live camera vs heat, blue-yellow blind); keep a margin. */
const MIN_DELTA_E = 25;

test("Globe markers: every pair of marker colours is clearly different, for every kind of vision", () => {
  const entries = Object.entries(globeMarkerColors);
  for (const [vision, matrix] of Object.entries(VISION) as [string, Matrix][]) {
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const [nameA, hexA] = entries[i]!;
        const [nameB, hexB] = entries[j]!;
        const distance = deltaE(simulate(hexToRgb(hexA), matrix), simulate(hexToRgb(hexB), matrix));
        assert.ok(
          distance >= MIN_DELTA_E,
          `${nameA} (${hexA}) and ${nameB} (${hexB}) are too close for ${vision} vision: ΔE ${distance.toFixed(1)} < ${MIN_DELTA_E}`,
        );
      }
    }
  }
});

test("Globe markers: a heat detection with a camera nearby is not the plain heat colour", () => {
  assert.notEqual(globeMarkerColors.fireWithCamera, globeMarkerColors.fire);
});

test("Globe markers: the ring around a heat detection with a camera is the same purple, made see-through", () => {
  const match = /^rgba\((\d+), (\d+), (\d+), (0?\.\d+)\)$/.exec(globeFireWithCameraRing);
  assert.ok(match, `unexpected ring colour: ${globeFireWithCameraRing}`);
  const [r, g, b] = hexToRgb(globeMarkerColors.fireWithCamera).map((c) => Math.round(c * 255));
  assert.deepEqual([Number(match[1]), Number(match[2]), Number(match[3])], [r, g, b]);
  const alpha = Number(match[4]);
  assert.ok(alpha > 0.15 && alpha < 0.6, `ring opacity ${alpha} should be faint but visible`);
});
