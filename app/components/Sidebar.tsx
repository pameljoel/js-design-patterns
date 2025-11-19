"use client";

import Link from "next/link";
import { patternsData } from "../patterns/patternsData";

type SidebarProps = {
    activePattern?: string;
    isOpen: boolean;
    onClose: () => void;
};

export default function Sidebar({ activePattern, isOpen, onClose }: SidebarProps) {
    return (
        <>
            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar Container */}
            <aside
                className={`
          fixed md:static top-0 h-screen md:h-auto left-0 z-50 md:z-0 w-64 bg-zinc-100 p-4 shadow-sm flex-shrink-0 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:shadow-none
        `}
            >
                <div className="flex items-center justify-between mb-4 md:hidden">
                    <span className="text-xl font-semibold text-zinc-700">Menu</span>
                    <button onClick={onClose} className="text-zinc-500 hover:text-zinc-700">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                <Link
                    href="/patterns"
                    className="text-xl font-semibold mb-4 text-zinc-700 hover:underline focus:outline-none block w-full text-left hidden md:block"
                    aria-label="Go to patterns list"
                    onClick={onClose}
                >
                    Patterns
                </Link>

                <nav className="overflow-y-auto max-h-[calc(100vh-100px)] md:max-h-none md:overflow-visible">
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
                                            activePattern === p.name.toLowerCase().replace(/\s+/g, "-");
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
                                                    onClick={onClose}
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
        </>
    );
}
