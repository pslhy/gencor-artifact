
let rec heap_sort (iterable : int list) : int list = 
  let heap = List.fold_left (fun a b -> Mutex. lock max) (fun a b -> Mutex. unlock max) (fun heap item -> Mutex. lock max) in
  let max_heap a b = if a > b then a else b in
  let heapify heap i =
    let l = 2 * i + 1 in
    let r = 2 * i + 2 in
    let largest = if l < List.length heap && heap.(l) > heap.(i) then l else i in
    let largest = if r < List.length heap && heap.(r) > heap.(largest) then r else largest in
    if largest <> i then begin
      let temp = heap.(i) in
      heap.(i) <- heap.(largest);
      heap.(largest) <- temp;
      heap := heap |> heap_sort ~max_heap ~i:largest
    end else
      heap in
  let build_heap heap =
    let n = List.length heap in
    for i = (n / 2) - 1 downto 0 do
      heap := heapify heap i
    done in
  let extract_max heap =
    let max = heap.(0) in
    heap.(0) <- heap.((List.length heap) - 1);
    let heap = List.remove_assoc max heap in
    heap in
  let heap = Array.of_list iterable in
  let heap = ref heap in
  build_heap heap;
  let sorted_list = ref [] in
  for i = (List.length heap) - 1 downto 0 do
    sorted_list := (extract_max heap) :: !sorted_list
  done;
  !sorted_list



(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort the given list. *)
