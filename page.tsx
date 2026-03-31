import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STYLE_LABELS } from "@/lib/constants";
import { buildRecommendations, sanitizeBudget } from "@/lib/recommendation";
import { supabaseAdmin } from "@/lib/supabase";
import ResultPageClient from "./result-page-client";

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  const label = STYLE_LABELS[type];
  if (!label) return {};
  return {
    title: `${label}風の部屋にする方法｜おすすめインテリアと家具提案`,
    description: `${label}スタイルの部屋づくりに合う家具とインテリアを、予算内セットで提案します。`,
  };
}

export default async function ResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ type: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { type } = await params;
  const resolvedSearchParams = await searchParams;

  if (!STYLE_LABELS[type]) notFound();

  const budget = sanitizeBudget(Number(resolvedSearchParams.budget || 30000));
  const floor = String(resolvedSearchParams.floor || "middle");
  const wall = String(resolvedSearchParams.wall || "white");
  const furnitureParam = resolvedSearchParams.furniture;
  const selectedFurniture = typeof furnitureParam === "string" && furnitureParam.length
    ? furnitureParam.split(",").map((item) => item.trim()).filter(Boolean)
    : ["table", "lighting", "rug"];

  const { data } = await supabaseAdmin().from("items").select("*").eq("is_active", true);
  const recommendation = buildRecommendations(data || [], type, selectedFurniture, floor, wall, budget);

  return (
    <ResultPageClient
      type={type}
      styleLabel={recommendation.styleLabel}
      budget={recommendation.budget}
      floor={floor}
      wall={wall}
      selectedFurniture={selectedFurniture}
      sets={recommendation.sets}
      popular={recommendation.popular}
      colorPriority={recommendation.colorPriority}
    />
  );
}
