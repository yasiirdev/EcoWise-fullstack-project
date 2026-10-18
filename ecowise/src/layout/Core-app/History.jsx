import History from "../../components/appComponents/history";
export default function HistoryPage() {
  return (
    <>
      <div>
        <div>
          <p className="text-x font-Mon md:text-3xl font-bold text-green-900">
            Scan History
          </p>
          <p className="text-xs md:text-lg font-Inter text-gray-600">
            Review and export your historical product impact assessments.
            Monitor your progress toward a lower carbon lifestyle.
          </p>
        </div>
        <div className="py-5">
          <History />
        </div>
      </div>
    </>
  );
}
