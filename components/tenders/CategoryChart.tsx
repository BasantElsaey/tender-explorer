"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatNumber } from "@/lib/format";
import { getTranslations } from "@/lib/translations";
import type { Language, TenderCategory } from "@/types/tender";

const CHART_COLORS: Record<TenderCategory, string> = {
  it: "var(--chart-it)",
  construction: "var(--chart-construction)",
  healthcare: "var(--chart-healthcare)",
  consulting: "var(--chart-consulting)",
  maintenance: "var(--chart-maintenance)",
  supplies: "var(--chart-supplies)",
};

type ChartPoint = {
  category: TenderCategory;
  label: string;
  count: number;
  fill: string;
};

function toNumber(value: number | string | undefined) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function CategoryTick({
  x = 0,
  y = 0,
  payload,
  isRtl,
}: {
  x?: number | string;
  y?: number | string;
  payload?: { value?: string };
  isRtl: boolean;
}) {
  return (
    <text
      x={toNumber(x)}
      y={toNumber(y)}
      dy="0.35em"
      textAnchor={isRtl ? "start" : "end"}
      fill="var(--chart-tick)"
      fontSize={12}
    >
      {payload?.value}
    </text>
  );
}

function CountLabel({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  value = 0,
  language,
  isRtl,
}: {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  value?: number | string;
  language: Language;
  isRtl: boolean;
}) {
  const barX = toNumber(x);
  const barWidth = toNumber(width);
  const tip = Math.min(barX, barX + barWidth);
  const tail = Math.max(barX, barX + barWidth);

  return (
    <text
      x={isRtl ? tip - 8 : tail + 8}
      y={toNumber(y) + toNumber(height) / 2}
      dy="0.35em"
      textAnchor={isRtl ? "end" : "start"}
      fill="var(--chart-tick)"
      fontSize={12}
      fontWeight={600}
    >
      {formatNumber(toNumber(value), language)}
    </text>
  );
}

function ChartTooltip({
  active,
  payload,
  language,
}: {
  active?: boolean;
  payload?: TooltipContentProps<number, string>["payload"];
  language: Language;
}) {
  const point = payload?.[0]?.payload as ChartPoint | undefined;

  if (!active || !point) return null;

  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3 py-2 shadow-md dark:border-zinc-700 dark:bg-zinc-950">
      <p className="text-sm font-medium text-stone-800 dark:text-zinc-100">
        {point.label}
      </p>
      <p className="mt-1 text-sm font-semibold tabular-nums" style={{ color: point.fill }}>
        {formatNumber(point.count, language)}
      </p>
    </div>
  );
}

export function CategoryChart({
  counts,
}: {
  counts: { category: TenderCategory; count: number }[];
}) {
  const { language } = useLanguage();
  const t = getTranslations(language);
  const isRtl = language === "ar";
  const [ready, setReady] = useState(false);
  const maxCount = Math.max(...counts.map((item) => item.count), 1);
  const points: ChartPoint[] = counts.map((item) => ({
    category: item.category,
    label: t.categories[item.category],
    count: item.count,
    fill: CHART_COLORS[item.category],
  }));

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <section
      aria-labelledby="category-chart-title"
      className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2 id="category-chart-title" className="text-lg font-semibold tracking-tight">
        {t.chart.title}
      </h2>
      <p className="mt-1 text-sm text-stone-500 dark:text-zinc-400">
        {t.chart.description}
      </p>

      <ul className="sr-only">
        {points.map((point) => (
          <li key={point.category}>
            {point.label}: {formatNumber(point.count, language)}
          </li>
        ))}
      </ul>

      <div dir="ltr" className="mt-4 h-72 w-full min-w-0">
        {ready ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={points}
              layout="vertical"
              margin={
                isRtl
                  ? { top: 4, right: 4, bottom: 0, left: 36 }
                  : { top: 4, right: 36, bottom: 0, left: 4 }
              }
              style={{ fontFamily: "inherit" }}
            >
              <CartesianGrid
                horizontal={false}
                stroke="var(--chart-grid)"
                strokeDasharray="3 6"
              />
              <XAxis
                type="number"
                domain={[0, maxCount]}
                reversed={isRtl}
                allowDecimals={false}
                tickFormatter={(value) => formatNumber(Number(value), language)}
                tick={{ fill: "var(--chart-tick)", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                type="category"
                dataKey="label"
                orientation={isRtl ? "right" : "left"}
                width={isRtl ? 128 : 148}
                tick={(props) => <CategoryTick {...props} isRtl={isRtl} />}
                tickLine={false}
                axisLine={false}
                interval={0}
              />
              <Tooltip
                cursor={{ fill: "var(--chart-cursor)" }}
                content={({ active, payload }) => (
                  <ChartTooltip
                    active={active}
                    payload={payload}
                    language={language}
                  />
                )}
                contentStyle={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  boxShadow: "none",
                }}
              />
              <Bar
                dataKey="count"
                radius={isRtl ? [8, 0, 0, 8] : [0, 8, 8, 0]}
                maxBarSize={18}
                minPointSize={2}
                background={{ fill: "var(--chart-track)" }}
                isAnimationActive
              >
                {points.map((point) => (
                  <Cell
                    key={point.category}
                    fill={point.count === 0 ? "transparent" : point.fill}
                  />
                ))}
                <LabelList
                  dataKey="count"
                  content={(props) => (
                    <CountLabel
                      x={props.x}
                      y={props.y}
                      width={props.width}
                      height={props.height}
                      value={
                        typeof props.value === "number" ||
                        typeof props.value === "string"
                          ? props.value
                          : 0
                      }
                      language={language}
                      isRtl={isRtl}
                    />
                  )}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </section>
  );
}
