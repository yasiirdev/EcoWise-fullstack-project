import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LuDownload } from "react-icons/lu";
import History from "../../components/appComponents/history";
import StatusMessage from "../../components/appComponents/statusMessage";
import FormError from "../../auth/FormError";
import { deleteScan, fetchScans } from "../../state/reducer/scans";
import { downloadFile } from "../../lib/api";

export default function HistoryPage() {
  const dispatch = useDispatch();
  const { items, status, error, deletingId, deleteError } = useSelector(
    (store) => store.scans.list,
  );
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(null);

  useEffect(() => {
    dispatch(fetchScans());
  }, [dispatch]);

  const handleDelete = (scan) => {
    if (
      window.confirm(
        `Delete the scan of "${scan.itemName}"? This can't be undone.`,
      )
    ) {
      dispatch(deleteScan(scan.id));
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      await downloadFile("/api/scans/export", `ecowise-history-${today}.csv`);
    } catch (err) {
      setExportError(err.message);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xl font-Mon md:text-3xl font-bold text-green-900">
              Scan History
            </p>
            <p className="text-xs md:text-lg font-Inter text-gray-600">
              Review and export your historical product impact assessments.
              Monitor your progress toward a lower carbon lifestyle.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExport}
            disabled={isExporting || items.length === 0}
            className="flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LuDownload size={17} />
            {isExporting ? "Exporting..." : "Export CSV"}
          </button>
        </div>

        <div className="flex flex-col gap-3 py-5">
          <FormError message={exportError || deleteError} />
          {status === "succeeded" ? (
            <History
              scans={items}
              caption={`${items.length} scan${items.length === 1 ? "" : "s"}, newest first`}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          ) : (
            <StatusMessage
              status={status}
              error={error}
              onRetry={() => dispatch(fetchScans())}
            />
          )}
        </div>
      </div>
    </>
  );
}
