import { BookOpen, TrendingUp } from "lucide-react";
import Link from "next/link";

export function RightSidebar() {
    return (
        <aside className="sticky top-0 h-screen w-[300px] border-l border-border p-4 hidden lg:block overflow-y-auto no-scrollbar">
            <div className="flex flex-col gap-6">
                <div className="bg-secondary/20 rounded-xl p-3 border border-border/50">
                    <input
                        type="text"
                        placeholder="Search articles..."
                        className="w-full bg-transparent border-none outline-none placeholder:text-muted-foreground text-sm"
                    />
                </div>

                <div className="bg-secondary/10 rounded-xl border border-border/50 overflow-hidden">
                    <h2 className="font-bold text-lg p-4 pb-2">Trending Topics</h2>
                    <div className="flex flex-col">
                        {[
                            { category: "Finance", topic: "Trading Psychology", posts: "142" },
                            { category: "Investing", topic: "Risk Management", posts: "89" },
                            { category: "Business", topic: "Passive Income", posts: "67" },
                            { category: "Wealth", topic: "Financial Freedom", posts: "203" },
                        ].map((trend, i) => (
                            <div key={i} className="flex flex-col gap-0.5 px-4 py-3 hover:bg-secondary/20 cursor-pointer transition-colors">
                                <span className="text-xs text-muted-foreground font-medium">{trend.category} · Trending</span>
                                <span className="font-bold text-sm">{trend.topic}</span>
                                <span className="text-xs text-muted-foreground">{trend.posts} articles</span>
                            </div>
                        ))}
                        <div className="p-3 text-primary text-sm cursor-pointer hover:underline">Show more</div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-xl border border-emerald-700/30 p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-emerald-400" />
                        <h3 className="font-bold text-base">Quick Stats</h3>
                    </div>
                    <div className="space-y-2 mt-3">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground text-sm">This Month</span>
                            <span className="font-bold text-emerald-400">+$12.5k</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground text-sm">Win Rate</span>
                            <span className="font-bold">68%</span>
                        </div>
                    </div>
                    <Link
                        href="/tracker"
                        className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 px-4 text-sm font-medium transition flex items-center justify-center gap-2"
                    >
                        <BookOpen className="w-4 h-4" />
                        View Full Report
                    </Link>
                </div>
            </div>
        </aside>
    );
}
