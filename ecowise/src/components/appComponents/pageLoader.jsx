import { LuLeaf } from "react-icons/lu";

export default function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-t">
      <div className="flex flex-col items-center gap-3 text-emerald-900">
        <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-emerald-900 text-lime-200 shadow-sm">
          <LuLeaf size={24} />
        </div>
        <p className="font-Inter text-sm text-slate-500">Loading EcoWise...</p>
      </div>
    </div>
  );
}
