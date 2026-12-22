"use client";

import type { SchematicId } from "@/data/projects";
import { DocIntelSchematic } from "./DocIntelSchematic";
import { AuctionSchematic } from "./AuctionSchematic";
import { SerWaveformSchematic } from "./SerWaveformSchematic";

interface ProjectSchematicProps {
  schematicId: SchematicId;
  active: boolean;
}

export function ProjectSchematic({
  schematicId,
  active,
}: ProjectSchematicProps) {
  switch (schematicId) {
    case "docintel":
      return <DocIntelSchematic active={active} />;
    case "auction":
      return <AuctionSchematic active={active} />;
    case "ser":
      return <SerWaveformSchematic active={active} />;
  }
}