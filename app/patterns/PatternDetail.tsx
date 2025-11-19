"use client";

import React, { useEffect, useRef } from "react";
import { highlight } from "sugar-high";

import { Pattern } from "./patternsData";

export default function PatternDetail({ pattern }: { pattern: Pattern }) {
  const briefRef = useRef<HTMLPreElement>(null);
  const simpleRef = useRef<HTMLPreElement>(null);
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pattern.mermaid && mermaidRef.current) {
      import("mermaid").then((mermaid) => {
        mermaid.default.initialize({ startOnLoad: false, theme: "default" });
        mermaid.default.run({ nodes: [mermaidRef.current!] });
      });
    }
  }, [pattern]);

  if (!pattern) return null;
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-700 mb-4">{pattern.name}</h2>
      <p className="text-zinc-600 leading-relaxed mb-6">
        {pattern.explanation}
      </p>

      {pattern.mermaid && (
        <div className="mb-8 p-4 bg-white rounded-lg border border-zinc-200 shadow-sm overflow-x-auto">
          <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4">
            Visual Representation
          </h3>
          <div ref={mermaidRef} className="mermaid flex justify-center">
            {pattern.mermaid}
          </div>
        </div>
      )}

      <div className="mb-6">
        <details open>
          <summary className="text-lg font-semibold text-zinc-700 py-2 cursor-pointer hover:text-zinc-900">
            Real-World Example Code
          </summary>
          <pre
            ref={briefRef}
            className="bg-gray-800 rounded p-4 overflow-x-auto text-sm mb-2"
          >
            <code
              className="language-js"
              dangerouslySetInnerHTML={{ __html: highlight(pattern.briefCode) }}
            />
          </pre>
        </details>
      </div>
      <div>
        <details>
          <summary className="text-lg font-semibold text-zinc-700 py-2 cursor-pointer hover:text-zinc-900">
            Simplest Concept Code
          </summary>
          <pre
            ref={simpleRef}
            className="bg-gray-900 rounded p-4 overflow-x-auto text-sm"
          >
            <code
              className="language-js"
              dangerouslySetInnerHTML={{
                __html: highlight(pattern.simplestCode),
              }}
            />
          </pre>
        </details>
      </div>
    </div>
  );
}
