import { Label } from "@/components/ui/label";
import { Button, Input } from "@base-ui/react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AddMedicineModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl border border-stone-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <h2 className="text-lg font-semibold text-stone-800">Add Medicine</h2>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 transition"
          >
            ✕
          </button>
        </div>

        <form className="px-6 py-5 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Medicine Name</Label>
              <Input
                id="name"
                placeholder="e.g. Paracetamol 500mg"
                className="input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="type">Category</Label>
              <select id="type" className="input">
                <option value="">Select category</option>
                <option value="1">Tablet</option>
                <option value="2">Capsule</option>
                <option value="3">Syrup</option>
                <option value="4">Injection</option>
                <option value="5">Ointment</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                placeholder="e.g. Crocin"
                className="input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="price">Price Per Unit (₹)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="0.00"
                className="input"
                required
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="tax">Tax %</Label>
              <Input
                id="tax"
                type="number"
                step="0.01"
                placeholder="5"
                className="input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="stock">Stock Quantity</Label>
              <Input
                id="stock"
                type="number"
                placeholder="0"
                className="input"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input id="expiry" type="date" className="input" required />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              className="flex-1 justify-center bg-emerald-700 hover:bg-emerald-800 text-white px-2 py-2 flex items-center shadow-sm transition-all rounded-md"
            >
              Create Medicine
            </Button>

            <Button
              type="button"
              onClick={onClose}
              className="border border-stone-300 text-stone-700 hover:bg-stone-100 rounded-lg px-6 "
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
