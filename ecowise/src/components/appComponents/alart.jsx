import { GoLightBulb } from "react-icons/go";

export default function AlertCard({ tip }) {
  return (
    <div className="w-full h-full">
      <div className="glass-panel h-full p-5 rounded-2xl  shadow-xs border border-white/90 bg-white/70">
        <div className="flex items-center gap-2 mb-2 text-primary font-Mon font-bold text-xs uppercase tracking-wider">
          <span className="material-symbols-outlined text-base">
            <GoLightBulb />
          </span>
          <span className="">{tip.reason}</span>
        </div>
        <p className="mb-1 text-sm font-semibold text-emerald-950">
          {tip.title}
        </p>
        <p className="text-xs text-slate-600 leading-relaxed">{tip.body}</p>
      </div>
    </div>
  );
}
