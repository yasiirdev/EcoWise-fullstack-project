import { NavLink } from "react-router";
let isActive = undefined;

export default function MenuItem({ item }) {
  const Icon = item.icon;
  
  return (
    <li>
      <NavLink
        type="button"
        to ={`/app/${item.id}`} 
        aria-label={item.label}
        aria-current={ isActive === item.id ? "page" : undefined}
        className={({isActive})=>[
          "flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-center text-xs font-medium transition-colors duration-200 md:flex-row md:justify-start md:gap-3 md:px-4 md:py-3 md:text-left md:text-sm",
          isActive
            ? "bg-lime-300 text-emerald-950 shadow-sm"
            : "text-slate-500 hover:bg-slate-100 hover:text-slate-950",
        ].join(" ")}
      >
        <span
          className={[
            "flex  items-center justify-center rounded-xl transition-colors duration-200 md:h-10  md:w-10",
            isActive === item.id
              ? "bg-white/50 text-emerald-950 md:bg-lime-300"
              : "bg-transparent text-slate-600 md:bg-slate-50",
          ].join(" ")}
        >
          <Icon size={20} />
        </span>
        <span className="hidden md:inline">{item.label}</span>
      </NavLink> 
    </li>
  );
}