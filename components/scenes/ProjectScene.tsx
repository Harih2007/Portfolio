"use client";

import { useRef, type ComponentType } from "react";
import { useAmbientActive } from "@/lib/hooks";
import type { SceneKey } from "@/lib/data";
import MantisScene from "./MantisScene";
import TerraShieldScene from "./TerraShieldScene";
import RoadVisionScene from "./RoadVisionScene";
import SealScene from "./SealScene";
import VisionSpaceScene from "./VisionSpaceScene";
import FaberScene from "./FaberScene";
import "./scenes.css";

const SCENES: Record<SceneKey, ComponentType> = {
  mantis: MantisScene,
  terrashield: TerraShieldScene,
  roadvision: RoadVisionScene,
  seal: SealScene,
  visionspace: VisionSpaceScene,
  faber: FaberScene,
};

interface Props {
  scene: SceneKey;
  /** Describes the scene for screen readers */
  label: string;
}

export default function ProjectScene({ scene, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useAmbientActive(ref);
  const Scene = SCENES[scene];

  return (
    <div ref={ref} className="scene" role="img" aria-label={label}>
      <Scene />
    </div>
  );
}
