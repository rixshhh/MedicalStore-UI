import Header from "@/shared/components/Header";
import { useMedicineQuery } from "../queries";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@base-ui/react/button";
import { Pencil, Plus, Trash } from "lucide-react";
import AddMedicineModal from "./AddMedicine";
import { useState } from "react";

export default function List() {
  const { data, isLoading, error } = useMedicineQuery();

  const [open, setOpen] = useState(false);

  // const [dialogOpen, setDialogOpen] = useState(false);

  // const [editingMedicine, setEditingMedicine] =
  //   useState<Master.Medicine | null>(null);

  // // ✅ Open create dialog
  // const openNewDialog = () => {
  //   setEditingMedicine(null);
  //   setDialogOpen(true);
  // };

  // const {
  //   register,
  //   handleSubmit,
  //   control,
  //   reset
  // } = useForm<Master.MedicineForm>();

  // ✅ Open edit dialog
  // const handleEdit = (medicine: Master.Medicine) => {
  //   setEditingMedicine(medicine);
  //   setDialogOpen(true);
  // };

  const handleDelete = (id: number) => {
    console.log("Delete", id);
  };

  const medicines = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data)
      ? data
      : Array.isArray(data?.data?.items)
        ? data.data.items
        : [];

  const formatCurrency = (value: number) => {
    return `₹${value?.toFixed(2) || "0.00"}`;
  };

  const getStockBadge = (qty: number) => {
    if (qty === 0)
      return <span className="text-xs text-red-600">Out of Stock</span>;
    if (qty < 10) return <span className="text-xs text-yellow-600">Low</span>;
    return <span className="text-xs text-green-600">In Stock</span>;
  };

  const getExpiryBadge = (date: string) => {
    const today = new Date();
    const expiry = new Date(date);

    if (expiry < today)
      return <span className="text-xs text-red-600">Expired</span>;

    const diffDays =
      (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays < 30)
      return <span className="text-xs text-yellow-600">Expiring Soon</span>;

    return <span className="text-xs text-green-600">Valid</span>;
  };

  if (isLoading) {
    return (
      <div className="p-5 flex justify-center items-center">
        Loading medicines...
      </div>
    );
  }

  if (error) {
    return <div className="p-5 text-red-500">Failed to load data</div>;
  }

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Header
          title="Medicines"
          description="Manage your medicines inventory"
        />
        {/* form  */}
        <Button
          className="bg-emerald-700 hover:bg-emerald-800 text-white px-2 py-2 flex items-center shadow-sm transition-all rounded-md"
          data-testid="add-medicine-btn"
          onClick={() => setOpen(true)}
        >
          <Plus size={18} className="mr-2" />
          Add Medicine
        </Button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
        {medicines.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            No medicines found
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-b border-stone-100">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Name
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Category
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Brand
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Price
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Stock
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Tax %
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Expiry
                </TableHead>
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Created At
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {medicines.map((medicine: Master.Medicine) => (
                <TableRow key={medicine.id}>
                  <TableCell className="text-sm text-stone-900 font-medium">
                    {medicine.name}
                  </TableCell>

                  <TableCell className="text-sm text-stone-600">
                    {medicine.medicineTypeName || "-"}
                  </TableCell>

                  <TableCell className="text-sm text-stone-600">
                    {medicine.brand || "-"}
                  </TableCell>

                  <TableCell className="text-sm text-stone-900">
                    {formatCurrency(medicine.pricePerUnit)}
                  </TableCell>

                  <TableCell>{getStockBadge(medicine.stockQuantity)}</TableCell>

                  <TableCell>
                    {medicine.taxPercentage
                      ? `${medicine.taxPercentage}%`
                      : "0%"}
                  </TableCell>

                  <TableCell>
                    {medicine.expiryDate ? (
                      <>
                        <div className="text-xs text-gray-600">
                          {new Date(medicine.expiryDate).toLocaleDateString()}
                        </div>
                        {getExpiryBadge(medicine.expiryDate)}
                      </>
                    ) : (
                      "-"
                    )}
                  </TableCell>

                  <TableCell>
                    {medicine.createdAt
                      ? new Date(medicine.createdAt).toLocaleDateString()
                      : "-"}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(medicine)}
                      >
                        <Pencil size={16} />
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(medicine.id)}
                        className="text-red-600"
                      >
                        <Trash size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

       <AddMedicineModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
