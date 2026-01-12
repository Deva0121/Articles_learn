"use client";

import Link from "next/link";
import { BookOpen, TrendingUp, PenSquare, LogOut, CheckSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "Home", icon: BookOpen, href: "/" },
    { label: "P&L Tracker", icon: TrendingUp, href: "/tracker" },
    { label: "To-Do List", icon: CheckSquare, href: "/todo" },
    { label: "Write", icon: PenSquare, href: "/write" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sticky top-0 h-screen w-[70px] xl:w-[240px] border-r border-border p-2 xl:p-4 hidden md:flex flex-col justify-between">
            <div className="flex flex-col gap-2 xl:gap-6">
                <div className="px-2 xl:px-4 py-2 flex justify-center xl:justify-start">
                    <h1 className="text-xl font-bold tracking-tight hidden xl:block">Wealth Journal</h1>
                    <div className="w-8 h-8 bg-primary rounded-full xl:hidden" />
                </div>
                <nav className="flex flex-col gap-2">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-4 px-3 py-3 rounded-full text-lg transition-colors justify-center xl:justify-start",
                                    isActive
                                        ? "font-bold bg-secondary/50"
                                        : "hover:bg-secondary/30"
                                )}
                            >
                                <item.icon className="w-6 h-6" />
                                <span className="hidden xl:inline">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
                <Link
                    href="/write"
                    className="bg-primary text-primary-foreground rounded-full py-3 text-base font-bold shadow-md hover:opacity-90 transition mt-4 w-12 h-12 xl:w-full xl:h-auto flex items-center justify-center"
                >
                    <span className="hidden xl:inline">Write Article</span>
                    <PenSquare className="w-5 h-5 xl:hidden" />
                </Link>
            </div>

            <div className="px-2 xl:px-4 py-4">
                <div className="flex items-center gap-3 p-3 rounded-full hover:bg-secondary/30 cursor-pointer justify-center xl:justify-start">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                    <div className="hidden xl:flex flex-col">
                        <span className="font-bold text-sm">My Journal</span>
                        <span className="text-muted-foreground text-xs">@wealthbuilder</span>
                    </div>
                    <LogOut className="w-4 h-4 ml-auto hidden xl:block text-muted-foreground" />
                </div>
            </div>
        </aside>
    );
}
