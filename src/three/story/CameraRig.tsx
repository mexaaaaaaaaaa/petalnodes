import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { IslandAnchors } from "@/three/island/islandGenerator";
import { storyStore } from "@/lib/storyStore";

interface CameraKeyframe {
  p: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();
const _proj = new THREE.Vector3();
const _dir = new THREE.Vector3();

export type AnchorScreenCallback = (
  projected: Record<keyof IslandAnchors, { x: number; y: number; visible: boolean }>,
) => void;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = THREE.MathUtils.lerp;

/** Piecewise-linear value over [progress, value] stops, smoothed. */
function track(p: number, stops: [number, number][]): number {
  if (p <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, v0] = stops[i];
    const [p1, v1] = stops[i + 1];
    if (p <= p1) return lerp(v0, v1, smooth(clamp01((p - p0) / (p1 - p0))));
  }
  return stops[stops.length - 1][1];
}

/**
 * Desktop island side (+1 = island right / card left, -1 = island left).
 * Seed & Roots & Build: island right. Shield & Neighbors: island left.
 * Bloom: near centre, then the house push takes over.
 */
const SIDE_TRACK: [number, number][] = [
  [0, 1],
  [0.26, 1],
  [0.38, -1],
  [0.52, -1],
  [0.6, 1],
  [0.72, 1],
  [0.8, -1],
  [0.9, 0.25],
  [0.96, 0],
  [1, 0],
];

/**
 * Mobile camera distance: hero is a single sketch cube (close), then the
 * camera pulls back as terrain assembles so the WHOLE island fits the
 * portrait width at every chapter, and finally pushes into the house.
 */
/**
 * Desktop distance floor per chapter: island diameter ~31 blocks (+dome 33)
 * must fit the free half opposite the 385px card at 1920x959 (fov 38).
 * dist 54 => island ~42% of viewport width, centred in the free half.
 */
const DESKTOP_DIST: [number, number][] = [
  [0, 0],
  [0.24, 0],
  [0.34, 56],
  [0.46, 56],
  [0.66, 54],
  [0.86, 54],
  [0.92, 52],
  [0.97, 0],
  [1, 0],
];

const MOBILE_DIST: [number, number][] = [
  [0, 8.5],
  [0.08, 11],
  [0.16, 34],
  [0.28, 60],
  [0.4, 68],
  [0.46, 68],
  [0.58, 64],
  [0.66, 64],
  [0.8, 66],
  [0.9, 64],
  [0.96, 42],
  [1, 15],
];

export function CameraRig({
  anchors,
  isMobile,
  onProjectAnchors,
}: {
  anchors: IslandAnchors;
  isMobile: boolean;
  onProjectAnchors?: AnchorScreenCallback;
}) {
  const { camera, size } = useThree();

  const keyframes = React.useMemo<CameraKeyframe[]>(
    () => [
      // Seed hero — close on the single sketch cube + sprout
      { p: 0.0, pos: new THREE.Vector3(3.4, 2.9, 4.6), look: new THREE.Vector3(0, 0.6, 0) },
      { p: 0.1, pos: new THREE.Vector3(6.5, 3.4, 8.5), look: new THREE.Vector3(0, 0.2, 0) },
      // Roots — low side view, terrain + glowing ore underside
      { p: 0.24, pos: new THREE.Vector3(13, -4.5, 30), look: new THREE.Vector3(0, -3.2, 0) },
      // Shield — eye level, whole dome in frame
      { p: 0.4, pos: new THREE.Vector3(19, 9, 31), look: new THREE.Vector3(0, 1.6, 0) },
      // Build — high three-quarter aerial
      { p: 0.58, pos: new THREE.Vector3(-19, 20, 27), look: new THREE.Vector3(0, 0.6, 0) },
      // Neighbors — lower, pond/house side, still whole island
      { p: 0.76, pos: new THREE.Vector3(21, 8, 29), look: new THREE.Vector3(0, 0.4, 0) },
      // Bloom — finished island, wide and proud
      { p: 0.9, pos: new THREE.Vector3(23, 15, 32), look: new THREE.Vector3(0, -0.4, 0) },
      // House entry — descend to the facade, noren wipe covers the pass
      {
        p: 1.0,
        pos: new THREE.Vector3(anchors.house.x + 3.2, anchors.house.y + 0.6, anchors.house.z - 9.5),
        look: new THREE.Vector3(anchors.house.x, anchors.house.y - 0.6, anchors.house.z),
      },
    ],
    [anchors],
  );

  const anchorVecs = React.useMemo(
    () => ({
      seed: new THREE.Vector3(anchors.seed.x, anchors.seed.y, anchors.seed.z),
      ore: new THREE.Vector3(anchors.ore.x, anchors.ore.y, anchors.ore.z),
      domeRim: new THREE.Vector3(anchors.domeRim.x, anchors.domeRim.y, anchors.domeRim.z),
      house: new THREE.Vector3(anchors.house.x, anchors.house.y, anchors.house.z),
      mascots: new THREE.Vector3(anchors.mascots.x, anchors.mascots.y, anchors.mascots.z),
    }),
    [anchors],
  );

  useFrame(({ clock }) => {
    const p = storyStore.progress;
    const t = clock.getElapsedTime();
    const aspect = size.width / Math.max(1, size.height);
    const persp = camera as THREE.PerspectiveCamera;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(persp.fov / 2));

    let k0 = keyframes[0];
    let k1 = keyframes[keyframes.length - 1];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (p >= keyframes[i].p && p <= keyframes[i + 1].p) {
        k0 = keyframes[i];
        k1 = keyframes[i + 1];
        break;
      }
    }
    const localT = smooth(clamp01((p - k0.p) / Math.max(1e-5, k1.p - k0.p)));
    _pos.copy(k0.pos).lerp(k1.pos, localT);
    _look.copy(k0.look).lerp(k1.look, localT);

    if (!isMobile) {
      const floor = track(p, DESKTOP_DIST);
      if (floor > 0) {
        _dir.copy(_pos).sub(_look);
        const cur = _dir.length();
        if (cur < floor) _pos.copy(_look).addScaledVector(_dir.normalize(), floor);
      }
    }

    if (isMobile) {
      // Direction from the desktop keyframes, distance from the mobile
      // track, aim at island centre then drop the aim so the island sits
      // in the upper ~55% with the paper card below — no seam, the card
      // simply overlays the cream void.
      const housePush = seg(p, 0.93, 1);
      const dist = track(p, MOBILE_DIST);
      _dir.copy(_pos).sub(_look).normalize();
      _look.set(
        lerp(0, anchors.house.x, housePush),
        lerp(p < 0.1 ? 0.7 : -1.2, anchors.house.y - 0.6, housePush),
        lerp(0, anchors.house.z, housePush),
      );
      _pos.copy(_look).addScaledVector(_dir, dist);
      // Island centre ~26% from top during chapters, hero cube ~30%.
      const lift = lerp(0.24, 0.28, seg(p, 0.08, 0.2)) * (1 - housePush);
      _look.y -= dist * tanHalfFov * lift * 2;
    }

    // Gentle idle orbit once the island is alive
    if (p > 0.6 && p < 0.93) {
      const amp = seg(p, 0.62, 0.8) * (1 - seg(p, 0.88, 0.93)) * 1.1;
      _pos.x += Math.sin(t * 0.28) * amp;
      _pos.z += Math.cos(t * 0.28) * amp * 0.5;
    }

    camera.position.copy(_pos);
    camera.lookAt(_look);

    if (!isMobile) {
      // Shift the island opposite the paper card.
      const side = track(p, SIDE_TRACK);
      const dist = _pos.distanceTo(_look);
      camera.translateX(-side * dist * tanHalfFov * aspect * 0.26);
    }
    camera.updateMatrixWorld();

    if (onProjectAnchors) {
      const projected = {} as Record<
        keyof IslandAnchors,
        { x: number; y: number; visible: boolean }
      >;
      (Object.keys(anchorVecs) as (keyof IslandAnchors)[]).forEach((key) => {
        _proj.copy(anchorVecs[key]).project(camera);
        projected[key] = {
          x: ((_proj.x + 1) * 0.5) * size.width,
          y: ((1 - _proj.y) * 0.5) * size.height,
          visible: _proj.z < 1 && _proj.z > -1,
        };
      });
      onProjectAnchors(projected);
    }
  });

  return null;
}
