import { Navigate, Route, Routes } from "react-router-dom";
import List from "./pages/List";

export default function MedicineTypes() {
  return (
    <>
      <Routes>
        <Route index element={<Navigate to="list" />} />
        <Route path="list" element={<List />} />
      </Routes>
    </>
  );
}
