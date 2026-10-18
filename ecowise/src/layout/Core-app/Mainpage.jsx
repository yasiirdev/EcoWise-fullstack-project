import Menu from "./Menu";
import { Outlet } from "react-router";


export default function MainPage() {

  return (
    <div className="min-h-screen bg-t md:flex md:items-start">
      <Menu  />
      <main className="min-h-screen flex-1 overflow-y-auto px-4 pb-28 pt-4 sm:px-6 md:h-screen md:px-8 md:pb-8 md:pt-8 lg:px-10">
        <div className="mx-auto h-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
