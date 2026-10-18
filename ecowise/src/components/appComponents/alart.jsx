import { GoLightBulb } from "react-icons/go";

export default function AlertCard() {
  return (
    <div className="grid w-full max-w-md items-start gap-4 my-4">
      <div className="glass-panel p-5 rounded-2xl  shadow-xs border border-white/90 bg-white/70">
        <div className="flex items-center gap-2 mb-2 text-primary font-headline font-bold text-xs uppercase tracking-wider">
          <span className="material-symbols-outlined text-base">
            <GoLightBulb />
          </span>
          <span className="">Weekly Carbon Tip</span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Switching from liquid bottles to solid shampoo &amp; laundry sheets
          eliminates 88% of transport packaging carbon.
        </p>
        </div>
    </div>
  )
}
