import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createEditCabin } from "../../services/apiCabins";

export function useCreateCabin() {
  const queryClient = useQueryClient();
  const { mutate: createCabin, isPending: isCreating } = useMutation({
    mutationFn: createEditCabin,
    onSuccess: () => {
      toast.success("Cabin created successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      //   reset(); //can't have this inside the hook its from useForm but can call it from the component passing onSuccess as option
    },
    onError: (error) => {
      toast.error("Error creating cabin: " + error.message);
    },
  });
  return { createCabin, isCreating };
}
