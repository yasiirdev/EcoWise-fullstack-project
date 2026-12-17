import { Link } from "react-router";
import { LuTrash2 } from "react-icons/lu";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { formatDate, formatKg, scoreTone } from "../../lib/impact";

export default function History({
  scans = [],
  caption = "Recent Product Scans",
  // Pass onDelete to show a delete button on each row
  onDelete,
  deletingId = null,
}) {
  const columnCount = onDelete ? 6 : 5;

  return (
    <div className="bg-white/70 text-black p-4 sm:p-8 rounded-2xl border w-full">
      <Table>
        <TableCaption>{caption}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Carbon</TableHead>
            <TableHead className="hidden sm:table-cell">Date</TableHead>
            <TableHead className="text-right">Score</TableHead>
            {onDelete && (
              <TableHead className="w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {scans.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columnCount}
                className="py-8 text-center text-slate-500"
              >
                No scans yet.{" "}
                <Link
                  to="/app/detection"
                  className="font-semibold text-primary hover:underline"
                >
                  Analyze your first product
                </Link>
              </TableCell>
            </TableRow>
          ) : (
            scans.map((scan) => (
              <TableRow key={scan.id}>
                <TableCell className="font-medium capitalize">
                  {scan.itemName}
                  {scan.quantity > 1 && (
                    <span className="text-slate-500"> × {scan.quantity}</span>
                  )}
                </TableCell>
                <TableCell>{scan.category}</TableCell>
                <TableCell>{formatKg(scan.carbonKg)} kg CO2e</TableCell>
                <TableCell className="hidden sm:table-cell">
                  {formatDate(scan.createdAt)}
                </TableCell>
                <TableCell
                  className={`text-right font-semibold ${scoreTone(scan.ecoScore)}`}
                >
                  {scan.ecoScore}/100
                </TableCell>
                {onDelete && (
                  <TableCell className="text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(scan)}
                      disabled={deletingId === scan.id}
                      aria-label={`Delete scan of ${scan.itemName}`}
                      title="Delete scan"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:animate-pulse disabled:cursor-wait"
                    >
                      <LuTrash2 size={16} />
                    </button>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
