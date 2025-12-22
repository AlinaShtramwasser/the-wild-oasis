import toast from "react-hot-toast";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteCabin as deleteCabinApi } from "../../services/apiCabins";

export function useDeleteCabin() {
  const queryClient = useQueryClient();
  //callback fcn = mutate is returned and can be called to trigger the mutation
  const { isPending: deleting, mutate: deleteCabin } = useMutation({
    //without onSuccess callback the UI doesn't refresh so we will invalidate the cache
    mutationFn: deleteCabinApi,
    onSuccess: () => {
      toast.success("Cabin deleted successfully");
      //invalidate and refetch - the query key is hte one from CabinTable in my case cabins
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      //alternatively we can just reload the page
      //window.location.reload();
    },
    onError: (error) => {
      toast.error(`Error deleting cabin: ${error.message}`);
    },
  });

  return { deleting, deleteCabin };
}
