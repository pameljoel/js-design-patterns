"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

type LayoutProps = {
    children: React.ReactNode;
    activePattern?: string;
};

export default function Layout({ children, activePattern }: LayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Close sidebar when screen size increases to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="bg-stone-50 text-zinc-800 font-sans min-h-screen flex flex-col">
            <header className="bg-zinc-200 shadow-md py-4 px-6 md:px-8 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            className="md:hidden text-zinc-700 hover:text-zinc-900 focus:outline-none"
                            onClick={() => setIsSidebarOpen(true)}
                            aria-label="Open menu"
                        >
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
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                        <h1 className="text-2xl md:text-3xl font-bold text-zinc-700 truncate">
                            JS Design Patterns
                        </h1>
                    </div>
                </div>
            </header>

            <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full px-4 py-6 md:px-8 space-y-6 md:space-y-0 md:space-x-6 relative">
                <Sidebar
                    activePattern={activePattern}
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                />

                {/* Main Content Area */}
                <section className="flex-grow bg-white p-6 rounded-lg shadow-lg overflow-y-auto w-full">
                    {children}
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
