import { ApiServices } from "@/services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


const QUERY_KEY = ["medicines"];

export function useMedicineQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      return await ApiServices.get<Master.Medicine[]>("medicines");
    },
  });
}

export function useCreateMedicineMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (medicine: Master.MedicineForm) => {
      return await ApiServices.post<Master.Medicine>("medicines", medicine);
    },
    onSuccess: (result: Master.Medicine) => {
      if (!result) {
        return;
      }

      const existingMedicines =
        queryClient.getQueryData<Master.Medicine[]>(QUERY_KEY);

      if (!existingMedicines) return;

      queryClient.setQueryData<Master.Medicine[]>(QUERY_KEY, [
        ...existingMedicines,
        result,
      ]);
    },
  });
}

export function useEditMutation(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (medicine: Master.MedicineForm) => {
      return await ApiServices.put<Master.Medicine>(
        "medicines/" + id,
        medicine,
      );
    },
    onSuccess: (result: Master.Medicine) => {
      if (!result) {
        return;
      }

      const existingMedicines =
        queryClient.getQueryData<Master.Medicine[]>(QUERY_KEY);

      if (!existingMedicines) return;

      const index = existingMedicines.findIndex((b) => b.id === id);

      const firstPart = existingMedicines.slice(0, index);
      const secondPart = existingMedicines.slice(index + 1);
      queryClient.setQueryData<Master.Medicine[]>(QUERY_KEY, [
        ...firstPart,
        result,
        ...secondPart,
      ]);
    },
  });
}

export function useDeleteMedicineMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await ApiServices.del(`medicines/${id}`);
      return id;
    },
    onSuccess: (deletedMedicineId: number) => {
      const existingMedicine =
        queryClient.getQueryData<Master.Medicine[]>(QUERY_KEY);
      if (!existingMedicine) return;
      const updatedBooks = existingMedicine.filter(
        (medicine) => medicine.id !== deletedMedicineId,
      );
      queryClient.setQueryData<Master.Medicine[]>(QUERY_KEY, updatedBooks);
    },
  });
}