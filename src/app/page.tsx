"use client";

import React, { useState } from "react";

export default function Home() {
  const [code, setCode] = useState(`import math

def calculate_area(radius):
    if radius < 0:
        raise ValueError("Radius cannot be negative")
    
    area = math.pi * radius ** 2
    return area

# Example usage
print(calculate_area(5))`);
  const [commentedCode, setCommentedCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  const startCooldown = (seconds: number) => {
    setCooldown(seconds);
    const interval = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate comments");
      }

      const data = await response.json();
      setCommentedCode(data.commentedCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
      startCooldown(30);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(commentedCode);
  };

  return (
    <div className="bg-background-dark font-display text-slate-100 min-h-screen flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-border-dark bg-background-dark/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(60,131,246,0.5)]">
            <span className="material-symbols-outlined text-white text-xl">auto_awesome</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            Comment<span className="text-primary">.ai</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !code || cooldown > 0}
            className="flex min-w-[160px] items-center gap-2 justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-semibold shadow-[0_0_20px_rgba(60,131,246,0.4)] hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="material-symbols-outlined text-sm animate-spin">refresh</span>
            ) : cooldown > 0 ? (
              <span className="material-symbols-outlined text-sm">timer</span>
            ) : (
              <span className="material-symbols-outlined text-sm">bolt</span>
            )}
            <span>
              {isLoading ? "Generating..." : cooldown > 0 ? `Wait ${cooldown}s...` : "Generate Comments"}
            </span>
          </button>
        </div>
      </header>

      {/* Main Workspace Container */}
      <main className="flex-1 flex flex-col p-6 gap-6 overflow-hidden max-w-[1600px] mx-auto w-full">

        {/* Split View Workspace */}
        <div className="flex-1 flex gap-6 min-h-0">

          {/* Left Panel: Raw Code Editor */}
          <div className="flex-1 flex flex-col rounded-xl border border-border-dark bg-surface-dark overflow-hidden group shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-background-dark/40 border-b border-border-dark">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-slate-400 text-sm">code</span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Raw Python Code</span>
              </div>
              <span className="text-[10px] text-primary/60 font-mono">EDITABLE</span>
            </div>
            <div className="flex-1 relative font-mono text-sm overflow-hidden flex">
              <textarea
                className="flex-1 bg-transparent border-none focus:ring-0 p-4 text-slate-300 resize-none font-mono custom-scrollbar leading-relaxed"
                spellCheck="false"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your Python code here..."
              />
            </div>
          </div>

          {/* Right Panel: Commented AI Output */}
          <div className="flex-1 flex flex-col rounded-xl border border-primary/20 bg-background-dark overflow-hidden shadow-[0_0_40px_rgba(60,131,246,0.05)] relative">
            <div className="flex items-center justify-between px-4 py-3 bg-primary/5 border-b border-primary/20">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">auto_fix_high</span>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Commented Output</span>
              </div>
              {commentedCode && (
                <div className="flex items-center gap-2">
                  <div className="size-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] text-emerald-500 font-mono">AI OPTIMIZED</span>
                </div>
              )}
            </div>

            <div className="flex-1 font-mono text-sm p-4 overflow-y-auto custom-scrollbar leading-relaxed whitespace-pre text-slate-300 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
              {error && <div className="text-red-500 mb-4">{error}</div>}
              {commentedCode ? (
                <code>{commentedCode}</code>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 italic">
                  {isLoading ? "Generating comments..." : "Click 'Generate Comments' to see the output here."}
                </div>
              )}
            </div>

            {commentedCode && (
              <div className="p-3 border-t border-border-dark bg-surface-dark/50 flex justify-end gap-2 shrink-0">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold bg-primary text-white hover:bg-primary/90 transition-colors"
                >
                  Copy Result
                </button>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}
