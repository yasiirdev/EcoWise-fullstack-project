import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  // TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";

const invoices = [
  {
    name: "EcoFilter Bio-Capsules",
    status: "Household",
    soccor: "88/100",
    carbon: "0.12 kg CO2e",
  },
  {
    name: "HydroPure Glass Vesse",
    status: "Lifestyle",
    soccor: "55/100",
    carbon: "1.45 kg CO2e",
  },
  {
   name: "EverWear Smart Band",
    status: "Electronics",
    soccor: "77/100",
    carbon: "5.20 kg CO2e",
  },
  {
    name: "INV004",
    status: "Paid",
    soccor: "$450.00",
    carbon: "Credit Card",
  },
 ]

export default function History() {
  return (

    <div className="bg-white/70 text-black p-8 rounded-2xl   border w-full ">
    <Table >
      <TableCaption>Recent Product Scans</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-25">Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Carbon</TableHead>
          <TableHead className="text-right">Socor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice , indx) => (
          <TableRow key={indx}>
            <TableCell className="font-medium">{invoice.name}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.carbon}</TableCell>
            <TableCell className="text-right">{invoice.soccor}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      {/* <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter>*/}
      </Table>
    </div>
  )
}
