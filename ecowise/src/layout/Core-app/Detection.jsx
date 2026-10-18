import { IoMdLink } from "react-icons/io";
import { SiAlwaysdata } from "react-icons/si";
import AppFooter from "../../components/appComponents/footer";
export default function Detection() {
  return (
    <>
      <div className="text-black flex gap-5 flex-col ">
        <div>
          <p className="text-x font-Mon md:text-3xl font-bold text-green-900">
            Analyze Your Next Purchase.
          </p>
          <p className="text-xs md:text-lg font-Inter text-gray-600">
            Audit your carbon footprint and material ethics in real-time.
          </p>
        </div>

        <div className="glass-card p-4 md:p-lg shadow-sm bg-white/60 rounded-2xl">
          <div className="flex items-center gap-xs mb-md">
            <span className="text-primary p-1">
              <IoMdLink />
            </span>
            <h3 className=" text-lg  font-Inter">
              Product URL Analysis
            </h3>
          </div>
          <div className="relative p-2">
            {/* <textarea
              className="w-full  border py-3 p-3 rounded-2xl  focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
              placeholder="Paste your e-commerce product link here (Amazon, Shopify, etc.)..."
              rows="4"
            ></textarea>*/}
            <input type="text" id="product-name" placeholder="Search the name e.g platic bottle..." className="w-full  border py-3 p-3 rounded-2xl  focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none" />
          </div>
          <div className="mt-md flex justify-end">
            <button
              className="w-full sm:w-auto bg-sec text-white px-6 md:px-xl py-3 md:py-md rounded-2xl font-bold text-base  hover:opacity-95 transition-all active:scale-[0.98] shadow-lg shadow-green-200/50 flex items-center justify-center gap-2"
              id="analyzeBtn"
            >
              <SiAlwaysdata />
              Run AI Analysis
            </button>
          </div>
        </div>
        <AppFooter></AppFooter>
      </div>
    </>
  );
}
