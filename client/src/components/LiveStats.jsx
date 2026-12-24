
import {
    Activity,
    BarChart3,
    Flame,
    Radio
} from "lucide-react";

function LiveStats({ runs, wickets, overs, runRate, loading }) {
    const stats = [
        {
            label: "Total Runs",
            value: runs,
            icon: Activity,
            color: "text-blue-400",
            background: "bg-blue-500/10",
            border: "border-blue-500/20"
        },
        {
            label: "Wickets",
            value: wickets,
            icon: Flame,
            color: "text-red-400",
            background: "bg-red-500/10",
            border: "border-red-500/20"
        },
        {
            label: "Overs",
            value: overs,
            icon: Radio,
            color: "text-purple-400",
            background: "bg-purple-500/10",
            border: "border-purple-500/20"
        },
        {
            label: "Run Rate",
            value: runRate,
            icon: BarChart3,
            color: "text-emerald-400",
            background: "bg-emerald-500/10",
            border: "border-emerald-500/20"
        }
    ];

    return (
        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.label}
                        className={`group rounded-2xl border ${stat.border} bg-[#101827] p-4 transition duration-300 hover:-translate-y-1 hover:bg-[#151f32] sm:p-5`}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-medium text-slate-400 sm:text-sm">
                                {stat.label}
                            </p>

                            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.background}`}>
                                <Icon size={18} className={stat.color} />
                            </div>
                        </div>

                        <div className="mt-4 flex items-end justify-between">
                            <p className={`text-2xl font-black tracking-tight text-white sm:text-3xl ${loading ? "animate-pulse" : ""}`}>
                                {loading ? "--" : stat.value}
                            </p>

                            <span className={`mb-1 h-1.5 w-8 rounded-full ${stat.background}`} />
                        </div>
                    </div>
                );
            })}
        </section>
    );
}

export default LiveStats;
