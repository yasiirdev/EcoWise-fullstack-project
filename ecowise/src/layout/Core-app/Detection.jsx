import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { IoMdLink } from "react-icons/io";
import { SiAlwaysdata } from "react-icons/si";
import { FiArrowRight, FiInfo } from "react-icons/fi";
import AppFooter from "../../components/appComponents/footer";
import FormError from "../../auth/FormError";
import { Progress } from "../../../components/ui/progress";
import api from "../../lib/api";
import { clearLastScan, createScan } from "../../state/reducer/scans";
import { formatKg, scoreTone, treesPerYear } from "../../lib/impact";

const inputClass =
  "w-full border py-3 p-3 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none";

function ScanResult({ scan }) {
  return (
    <section className="rounded-2xl bg-white/70 p-5 shadow-sm md:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Analysis result
      </p>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-Mon text-xl font-bold capitalize text-emerald-950 md:text-2xl">
          {scan.itemName}
          {scan.quantity > 1 && (
            <span className="text-slate-500"> × {scan.quantity}</span>
          )}
        </h3>
        <span className="rounded-full bg-t px-3 py-1 text-xs font-semibold text-primary">
          {scan.category}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-xs">
          <p className="text-xs text-slate-500">Carbon footprint</p>
          <p className="font-Mon text-2xl font-bold text-green-600">
            {formatKg(scan.carbonKg)}
            <span className="text-sm text-slate-500"> kg CO2e</span>
          </p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-xs">
          <p className="text-xs text-slate-500">Eco-score</p>
          <p
            className={`font-Mon text-2xl font-bold ${scoreTone(scan.ecoScore)}`}
          >
            {scan.ecoScore}
            <span className="text-sm text-slate-500"> / 100</span>
          </p>
          <Progress value={scan.ecoScore} max={100} className="mt-2" />
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-xs">
          <p className="text-xs text-slate-500">Trees to absorb it in a year</p>
          <p className="font-Mon text-2xl font-bold text-green-600">
            {treesPerYear(scan.carbonKg)}
          </p>
        </div>
      </div>

      {!scan.matched && (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 sm:text-sm">
          <FiInfo className="mt-0.5 shrink-0" />
          We don&apos;t have data for this product yet, so this is a default
          estimate.
        </p>
      )}

      <Link
        to="/app/history"
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        Saved to your history <FiArrowRight />
      </Link>
    </section>
  );
}

export default function Detection() {
  const dispatch = useDispatch();
  const { lastScan, status, error } = useSelector(
    (store) => store.scans.create,
  );
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [knownItems, setKnownItems] = useState([]);
  const isLoading = status === "loading";

  // Suggestions are optional, so a failed request just shows none
  useEffect(() => {
    api
      .get("/api/items")
      .then(({ data }) => setKnownItems(data.items))
      .catch(() => setKnownItems([]));
  }, []);

  // Start with a clean form each time the page is opened
  useEffect(() => {
    dispatch(clearLastScan());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      createScan({ itemName: itemName.trim(), quantity: Number(quantity) }),
    );
  };

  return (
    <>
      <div className="text-black flex gap-5 flex-col ">
        <div>
          <p className="text-xl font-Mon md:text-3xl font-bold text-green-900">
            Analyze Your Next Purchase.
          </p>
          <p className="text-xs md:text-lg font-Inter text-gray-600">
            Audit your carbon footprint and material ethics in real-time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card p-4 md:p-6 shadow-sm bg-white/60 rounded-2xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-primary p-1">
              <IoMdLink />
            </span>
            <h3 className=" text-lg  font-Inter">Product Analysis</h3>
          </div>

          <div className="grid gap-3 p-2 sm:grid-cols-[1fr_8rem]">
            <label htmlFor="product-name" className="block space-y-1">
              <span className="text-xs font-semibold text-slate-500">
                Product name
              </span>
              <input
                type="text"
                id="product-name"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="Search the name e.g. plastic bottle..."
                maxLength={120}
                required
                className={inputClass}
              />
            </label>
            <label htmlFor="product-quantity" className="block space-y-1">
              <span className="text-xs font-semibold text-slate-500">
                Quantity
              </span>
              <input
                type="number"
                id="product-quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min={1}
                max={10000}
                step={1}
                required
                className={inputClass}
              />
            </label>
          </div>

          {knownItems.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 px-2 pt-1 text-xs">
              <span className="text-slate-500">Try:</span>
              {knownItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setItemName(item)}
                  className="rounded-full border border-emerald-200 bg-white px-3 py-1 capitalize text-emerald-800 transition hover:bg-t"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div className="px-2 pt-3">
            <FormError message={error} />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto bg-sec text-white px-6 md:px-8 py-3 rounded-2xl font-bold text-base  hover:opacity-95 transition-all active:scale-[0.98] shadow-lg shadow-green-200/50 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70"
              id="analyzeBtn"
            >
              <SiAlwaysdata />
              {isLoading ? "Analyzing..." : "Run AI Analysis"}
            </button>
          </div>
        </form>

        {lastScan && <ScanResult scan={lastScan} />}

        <AppFooter></AppFooter>
      </div>
    </>
  );
}
