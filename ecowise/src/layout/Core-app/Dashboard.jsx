import Card from "../../components/appComponents/card";
import ChartBar from "../../components/appComponents/chart";
import AlartCard from "../../components/appComponents/alart";
import History from "../../components/appComponents/history";
import Appfooter from "../../components/appComponents/footer";
const cardData = [
  {
    label: "Eco-Score Average",
    sup: 78,
    footer: "Top 15% in your neighborhood",
    sub: "/ 100",
    value: 78,
  },
  {
    label: "CARBON OFFSET TOTAL",
    sup: 124.5,
    footer: "Equivalent to 8 mature trees planted",
    sub: "kg CO2e",
    value: 30,
  },
  {
    label: "Eco-Credits Balance",
    sup: 720,
    footer: "80 pts until next physical tree plant",
    sub: "Pts",
    value: 90,
  },
];

export default function DashBoard() {
  return (
    <>
        <div>
          <p className="text-x font-Mon md:text-3xl font-bold text-green-900">
            Welcome back, Julian.
          </p>
          <p className="text-xs md:text-lg font-Inter text-gray-600">
            Here is your real-time environmental footprint and sustainable savings.
          </p>
        </div>
        <div className=" w-full grid  gap-3 lg:grid-cols-3   md:grid-cols-2  pt-4 ">
          {cardData.map((card, index) => (
            <Card
              key={index}
              label={card.label}
              value={card.value}
              footer={card.footer}
              sub={card.sub}
              sup={card.sup}
            />
          ))}
        </div>
        <div className="pt-5 xl:flex  xl:gap-5  w-full ">
          <ChartBar />
          <div className="hidden xl:block w-[35%]">
            <AlartCard />
            <AlartCard />
            <AlartCard />
          </div>
        </div>

        <div className="pt-5 flex gap-15 flex-col">
        <History />
        <Appfooter></Appfooter>
        </div>
      {/* <Appfooter></Appfooter>*/}
    </>
  );
}
