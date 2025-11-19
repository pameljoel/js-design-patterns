"use client";

import React, { useEffect, useRef, useState } from "react";
import { highlight } from "sugar-high";

import { Pattern } from "./patternsData";

export default function PatternDetail({ pattern }: { pattern: Pattern }) {
  const briefRef = useRef<HTMLPreElement>(null);
  const simpleRef = useRef<HTMLPreElement>(null);
  const mermaidRef = useRef<HTMLDivElement>(null);

  const [briefOutput, setBriefOutput] = useState<string[]>([]);
  const [simpleOutput, setSimpleOutput] = useState<string[]>([]);

  useEffect(() => {
    if (pattern.mermaid && mermaidRef.current) {
      import("mermaid").then((mermaid) => {
        mermaid.default.initialize({ startOnLoad: false, theme: "default" });
        mermaid.default.run({ nodes: [mermaidRef.current!] });
      });
    }
    // Reset outputs when pattern changes
    setBriefOutput([]);
    setSimpleOutput([]);
  }, [pattern]);

  const runCode = (code: string, setOutput: (output: string[]) => void) => {
    const logs: string[] = [];
    const originalLog = console.log;

    // Capture console.log
    console.log = (...args) => {
      logs.push(args.map(arg =>
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' '));
      originalLog(...args);
    };

    try {
      // Execute code
      new Function(code)();
    } catch (err) {
      logs.push(`Error: ${(err as Error).message}`);
    } finally {
      // Restore console.log
      console.log = originalLog;
      setOutput(logs);
    }
  };

  if (!pattern) return null;
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-700 mb-4">{pattern.name}</h2>
      <div className="min-[1200px]:flex min-[1200px]:gap-8 min-[1200px]:items-start mb-8">
        <p className="text-zinc-600 leading-relaxed mb-6 min-[1200px]:mb-0 min-[1200px]:flex-1">
          {pattern.explanation}
        </p>

        {pattern.mermaid && (
          <div className="mb-8 min-[1200px]:mb-0 p-4 bg-white rounded-lg border border-zinc-200 shadow-sm overflow-x-auto min-[1200px]:flex-1">
            <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4">
              Visual Representation
            </h3>
            <div ref={mermaidRef} className="mermaid flex justify-center">
              {pattern.mermaid}
            </div>
          </div>
        )}
      </div>

      <div className="mb-6">
        <details open>
          <summary className="text-lg font-semibold text-zinc-700 py-2 cursor-pointer hover:text-zinc-900">
            Real-World Example Code
          </summary>
          <div className="relative">
            <pre
              ref={briefRef}
              className="bg-gray-800 rounded p-4 overflow-x-auto text-sm mb-2"
            >
              <code
                className="language-js"
                dangerouslySetInnerHTML={{ __html: highlight(pattern.briefCode) }}
              />
            </pre>
            <button
              onClick={() => runCode(pattern.briefCode, setBriefOutput)}
              className="absolute top-2 right-2 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded shadow transition-colors"
            >
              Run Code
            </button>
          </div>
          {briefOutput.length > 0 && (
            <div className="bg-black text-green-400 font-mono text-sm p-4 rounded mb-2 border-l-4 border-green-600">
              <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Console Output</div>
              {briefOutput.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
        </details>
      </div>
      <div>
        <details>
          <summary className="text-lg font-semibold text-zinc-700 py-2 cursor-pointer hover:text-zinc-900">
            Simplest Concept Code
          </summary>
          <div className="relative">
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
            <button
              onClick={() => runCode(pattern.simplestCode, setSimpleOutput)}
              className="absolute top-2 right-2 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded shadow transition-colors"
            >
              Run Code
            </button>
          </div>
          {simpleOutput.length > 0 && (
            <div className="bg-black text-green-400 font-mono text-sm p-4 rounded mt-2 border-l-4 border-green-600">
              <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Console Output</div>
              {simpleOutput.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
        </details>
      </div>
    </div>
  );
}
