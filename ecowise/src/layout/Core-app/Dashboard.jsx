import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Card from "../../components/appComponents/card";
import ChartBar from "../../components/appComponents/chart";
import AlartCard from "../../components/appComponents/alart";
import History from "../../components/appComponents/history";
import Appfooter from "../../components/appComponents/footer";
import StatusMessage from "../../components/appComponents/statusMessage";
import { fetchScanStats, fetchTips } from "../../state/reducer/scans";
import { formatKg, treesPerYear } from "../../lib/impact";

function buildCards(stats) {
  const hasScans = stats.totalScans > 0;
  const thisMonth = stats.monthly.at(-1)?.scans ?? 0;

  return [
    {
      label: "Eco-Score Average",
      sup: hasScans ? stats.averageScore : "-",
      sub: "/ 100",
      value: hasScans ? stats.averageScore : 0,
      footer: hasScans
        ? `Based on ${stats.totalScans} scanned product${stats.totalScans === 1 ? "" : "s"}`
        : "Scan a product to get your score",
    },
    {
      label: "Carbon Footprint Scanned",
      sup: formatKg(stats.totalCarbonKg),
      sub: "kg CO2e",
      footer: hasScans
        ? `About ${treesPerYear(stats.totalCarbonKg)} trees needed for a year to absorb it`
        : "Total CO2e of the products you analyze",
    },
    {
      label: "Products Scanned",
      sup: stats.totalScans,
      sub: "Scans",
      footer: `${thisMonth} this month`,
    },
  ];
}

export default function DashBoard() {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.auth.user);
  const {
    data: stats,
    status,
    error,
  } = useSelector((store) => store.scans.stats);
  const tips = useSelector((store) => store.scans.tips);
  const firstName = user?.name.split(" ")[0];

  // Refetch on every visit so new scans from the Detection page show up
  useEffect(() => {
    dispatch(fetchScanStats());
    dispatch(fetchTips());
  }, [dispatch]);

  return (
    <>
      <div>
        <p className="text-xl font-Mon md:text-3xl font-bold text-green-900">
          Welcome back{firstName ? `, ${firstName}` : ""}.
        </p>
        <p className="text-xs md:text-lg font-Inter text-gray-600">
          Here is your real-time environmental footprint and sustainable
          savings.
        </p>
      </div>

      {!stats ? (
        <div className="pt-4">
          <StatusMessage
            status={status}
            error={error}
            onRetry={() => dispatch(fetchScanStats())}
          />
        </div>
      ) : (
        <>
          <div className=" w-full grid  gap-3 lg:grid-cols-3   md:grid-cols-2  pt-4 ">
            {buildCards(stats).map((card) => (
              <Card
                key={card.label}
                label={card.label}
                value={card.value}
                footer={card.footer}
                sub={card.sub}
                sup={card.sup}
              />
            ))}
          </div>
          {/* Tips sit beside the chart on wide screens and below it on smaller ones */}
          <div className="pt-5 flex flex-col gap-5 xl:flex-row w-full">
            <ChartBar monthly={stats.monthly} />
            <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:w-[35%] xl:shrink-0 xl:grid-cols-1">
              {tips.status === "failed" ? (
                <div className="col-span-full">
                  <StatusMessage
                    status={tips.status}
                    error={tips.error}
                    onRetry={() => dispatch(fetchTips())}
                  />
                </div>
              ) : (
                tips.items.map((tip) => <AlartCard key={tip.id} tip={tip} />)
              )}
            </div>
          </div>
        </>
      )}

      <div className="pt-5 flex gap-15 flex-col">
        {stats && <History scans={stats.recentScans} />}
        <Appfooter></Appfooter>
      </div>
    </>
  );
}
