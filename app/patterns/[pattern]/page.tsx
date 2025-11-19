import PatternDetail from "../PatternDetail";
import { patternsData, Pattern } from "../patternsData";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageProps } from "@/.next/types/app/page";

export default async function PatternPage({ params }: PageProps) {
  const resolvedParams = params ? await params : {};
  const pattern = resolvedParams.pattern ?? "";
  const patternObj = patternsData.find(
    (p: Pattern) => p.name.toLowerCase().replace(/\s+/g, "-") === pattern
  );
  if (!patternObj) return notFound();
  return (
    <div className="bg-stone-50 text-zinc-800 font-sans min-h-screen flex flex-col">
      <header className="bg-zinc-200 shadow-md py-4 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold text-zinc-700">
            JavaScript Design Patterns
          </h1>
        </div>
      </header>
      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full px-4 py-6 md:px-8 space-y-6 md:space-y-0 md:space-x-6">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-zinc-100 p-4 rounded-lg shadow-sm flex-shrink-0">
          <Link
            href="/patterns"
            className="text-xl font-semibold mb-4 text-zinc-700 hover:underline focus:outline-none block w-full text-left"
            aria-label="Go to patterns list"
          >
            Patterns
          </Link>
          <nav className="overflow-y-auto max-h-[calc(100vh-200px)]">
            {["Creational", "Structural", "Behavioral"].map((category) => (
              <div key={category} className="mb-2">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1 px-2">
                  {category}
                </h3>
                <ul className="space-y-0.5">
                  {patternsData
                    .filter((p) => p.category === category)
                    .map((p) => {
                      const url =
                        "/patterns/" + p.name.toLowerCase().replace(/\s+/g, "-");
                      const isActive =
                        pattern === p.name.toLowerCase().replace(/\s+/g, "-");
                      return (
                        <li key={p.name}>
                          <Link
                            href={url}
                            className={
                              "block px-2 py-0.5 rounded text-xs transition-colors " +
                              (isActive
                                ? "bg-zinc-200 text-zinc-900 font-medium"
                                : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900")
                            }
                          >
                            {p.name}
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        {/* Main Content Area */}
        <section className="flex-grow bg-white p-6 rounded-lg shadow-lg overflow-y-auto">
          <PatternDetail pattern={patternObj} />
        </section>
      </main>
      <footer className="bg-zinc-200 py-4 px-6 md:px-8 mt-6">
        <div className="max-w-7xl mx-auto text-center text-zinc-600 text-sm">
          &copy; 2025 JavaScript Design Patterns Guide. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export const dynamicParams = true;
