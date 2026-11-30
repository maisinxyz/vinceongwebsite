import type { Metadata } from "next";
import StardewEarthPageClient from "./StardewEarthPageClient";

export const metadata: Metadata = {
  title: "Stardew Earth — Vince Ong",
  description:
    "Stardew Earth: a farm digital twin that replays NASA weather to compare crop rotations. NASA Space Apps Challenge 2026 finalist (top 5).",
};

export default function StardewEarthPage() {
  return <StardewEarthPageClient />;
}
