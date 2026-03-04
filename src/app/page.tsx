// ABOUTME: Main page that renders multiple stacked financial projections.
// ABOUTME: Manages a list of projection cards, each with independent parameters.

"use client";

import { useState } from "react";
import { ProjectionCard } from "@/components/ProjectionCard";

let nextId = 1;

export default function Home() {
  const [projectionIds, setProjectionIds] = useState<number[]>([nextId++]);

  function addProjection() {
    setProjectionIds((ids) => [...ids, nextId++]);
  }

  function removeProjection(id: number) {
    setProjectionIds((ids) => ids.filter((i) => i !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Lifetime Financial Projection
        </h1>
        <button
          onClick={addProjection}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
        >
          Add Projection
        </button>
      </div>

      <div className="space-y-6">
        {projectionIds.map((id) => (
          <ProjectionCard
            key={id}
            onRemove={
              projectionIds.length > 1
                ? () => removeProjection(id)
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
