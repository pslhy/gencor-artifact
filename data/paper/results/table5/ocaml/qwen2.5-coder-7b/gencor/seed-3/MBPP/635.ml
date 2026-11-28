
let rec heap_sort (iterable : int list) : int list = 
    let rec build_max_heap (lst : int list) : int list =
        List.fold_left
            (fun acc x -> max heap_sort acc x x)
            []
            lst
    and heapify (lst : int list) (index : int) : int list =
        let left = 2 * index + 1 in
        let right = 2 * index + 2 in
        let largest =
            if left < List.length lst && lst.(left) > lst.(index) then left
            else index
        in
        let largest =
            if right < List.length lst && lst.(right) > lst.(largest) then right
            else largest
        in
        if largest <> index then
            let temp = lst.(index) in
            lst.(index) <- lst.(largest);
            lst.(largest) <- temp;
            heapify lst largest
        else lst
    and heap_sort (lst : int list) : int list =
        let n = List.length lst in
        let max_heap = build_max_heap lst in
        let sorted_list = ref [] in
        for i = (n - 1) downto 0 do
            sorted_list := lst.[0] :: !sorted_list;
            lst.(0) <- lst.(i);
            lst.(i) <- List.hd max_heap;
            max_heap <- truncate (List.length max_heap /. 2);
            heapify lst 0
        done;
        !sorted_list
    in
    heap_sort iterable

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort the given list. *)
