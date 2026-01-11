import type { ColumnDef } from "@tanstack/react-table";
import TableHOC from "./TableHOC";

export interface DataType {
  id: string;
  quantity: number;
  discount: number;
  amount: number;
  status: string;
}

const columns: ColumnDef<DataType>[] = [
  {
    header: "Id",
    accessorKey: "id",
  },
  {
    header: "Quantity",
    accessorKey: "quantity",
  },
  {
    header: "Discount",
    accessorKey: "discount",
  },
  {
    header: "Amount",
    accessorKey: "amount",
  },
  {
    header: "Status",
    accessorKey: "status",
  },
];

interface DashboardTableProps {
  data: DataType[];
}

const DashboardTable = ({ data }: DashboardTableProps) => {
  // ✅ Create the component ONCE
  const TransactionTable = TableHOC<DataType>(
    columns,
    data,
    "transaction-box",
    "Top Transaction",
    true
  );

  // ✅ Render it as a component
  return <TransactionTable />;
};

export default DashboardTable;
