import {
  LuHistory,
  LuLayoutDashboard,
  LuLeaf,
  LuScanSearch,
  LuUserRound,
} from "react-icons/lu";

import MenuItem from "../../components/appComponents/menuItem";

const MENU_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LuLayoutDashboard,
  },
  {
    id: "detection",
    label: "Detection",
    icon: LuScanSearch,
  },
  {
    id: "history",
    label: "History",
    icon: LuHistory,
  },
  {
    id: "profile",
    label: "Profile",
    icon: LuUserRound,
  },
];


export default function Menu() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur md:static md:w-72 md:max-w-[18rem] md:flex-none md:self-stretch md:rounded-r-4xl md:border-t-0 md:border-r md:px-6 md:py-7 md:shadow-[0_22px_50px_rgba(15,23,42,0.08)]">
      <div className="hidden items-center gap-3 md:flex">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-900 text-lime-200 shadow-sm">
          <LuLeaf size={24} />
        </div>

        <div>
          <p className="text-2xl font-semibold tracking-tight text-emerald-950">
            EcoWise AI
          </p>
          <p className="text-sm text-slate-500">Sustainable Assistant</p>
        </div>
      </div>

      <nav className="md:mt-6" aria-label="Primary navigation">
        <ul className="grid grid-cols-4 gap-2 md:grid-cols-1 md:gap-2">
          {MENU_ITEMS.map((item) => (
            <MenuItem
              key={item.id}
              item={item}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
}
