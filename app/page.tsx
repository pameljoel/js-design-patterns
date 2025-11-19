"use client";
import { useState, useRef, useEffect } from "react";
// Chart.js is a client-side library, so we import dynamically
// Removed unused ChartType import
import ChartMod from "chart.js/auto"; // Import Chart.js auto module
function PatternsDonutChart({
  data,
}: {
  data: { [category: string]: number };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ChartMod || !canvasRef.current) return;
    // Chart.js ESM/CJS interop: use .default if present
    const ChartCtor = (ChartMod as { default?: unknown })?.default ?? ChartMod;
    const chart = new (ChartCtor as new (
      ctx: HTMLCanvasElement,
      config: unknown
    ) => unknown)(canvasRef.current, {
      type: "doughnut",
      data: {
        labels: Object.keys(data),
        datasets: [
          {
            data: Object.values(data),
            backgroundColor: [
              "#fde68a", // Creational
              "#a5b4fc", // Structural
              "#fca5a5", // Behavioral
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { color: "#52525b", font: { size: 14 } },
          },
        },
        cutout: "70%",
        responsive: true,
        maintainAspectRatio: false,
      },
    });
    return () => (chart as { destroy: () => void }).destroy();
  }, [data]);
  return (
    <div className="w-full h-64 flex items-center justify-center">
      <canvas ref={canvasRef} width={320} height={256} />
    </div>
  );
}
import PatternDetail from "./patterns/PatternDetail";
import Link from "next/link";
import { patternsData, Pattern } from "./patterns/patternsData";
import Layout from "./components/Layout";

export default function Home() {
  const [selected, setSelected] = useState<Pattern | null>(null);

  return (
    <Layout>
      {!selected ? (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-700 mb-4">
              Welcome to the Interactive Design Patterns Guide
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-4">
              This single-page application is designed to help you easily
              explore and understand common JavaScript design patterns. On
              the left (or in the menu on mobile), you&apos;ll find a list of all patterns. Simply
              click on a pattern name to load its detailed explanation and
              code examples here.
            </p>
            <p className="text-zinc-600 leading-relaxed">
              Each pattern comes with a brief explanation, a more
              comprehensive code example, and a simplified version to
              highlight the core concept. The goal is to provide a clear,
              concise, and interactive resource for learning these
              fundamental software design principles.
            </p>
          </div>
          {/* Chart and overview placeholder (to be implemented) */}
          <div className="mt-8 pt-8 border-t border-zinc-200">
            <h2 className="text-2xl font-bold text-zinc-700 mb-4">
              Design Patterns Overview
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-4">
              This chart visually represents the distribution of the design
              patterns across their main categories: Creational, Structural,
              and Behavioral. It offers a quick way to understand the
              proportion of patterns in each category.
            </p>
            <div className="chart-container">
              {/* Chart.js donut chart */}
              <PatternsDonutChart
                data={patternsData.reduce((acc, p) => {
                  acc[p.category] = (acc[p.category] || 0) + 1;
                  return acc;
                }, {} as { [category: string]: number })}
              />
            </div>
          </div>
        </>
      ) : (
        <PatternDetail pattern={selected} />
      )}
    </Layout>
  );
}
