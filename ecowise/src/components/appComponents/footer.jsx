export default function AppFooter() {
  return (
    <>
      <footer className=" pt-6 border-t border-slate-200/60 hidden md:flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-Mon font-bold text-primary">EcoWise AI</span>
          <span className="">•</span>
          <span className="">
            Earth-First Sustainable Intelligence © {new Date().getFullYear()}
          </span>
        </div>
        {/* <div className="flex items-center gap-4">
  <a className="hover:text-primary transition-colors" href="#">facebook</a>
  <a className="hover:text-primary transition-colors" href="#">what'sApp</a>
  <a className="hover:text-primary transition-colors" href="#">API &amp; Enter</a>
  </div>*/}
      </footer>
    </>
  );
}
