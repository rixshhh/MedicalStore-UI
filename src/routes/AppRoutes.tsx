
import Dashboard from "@/features/dashboard";
import MedicineTypes from "@/features/medicine-types";
import Medicines from "@/features/medicines";
import Sales from "@/features/sales";
import MainLayout from "@/layout/MainLayout";
import { Route, Routes } from "react-router-dom";

export default function AppRoutes() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="medicines/*" element={<Medicines />} />
          <Route path="medicine-types/*" element={<MedicineTypes />} />
          <Route path="sales/*" element={<Sales />} />
        </Route>
      </Routes>
    </>
  );
}
