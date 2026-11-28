
let rec heap_sort (iterable : int list) : int list = 
  let rec build_heap arr =
    let len = List.length arr in
    List.fold_left (fun acc x -> 
      let parent = (List.length acc - 1) / 2 in
      let rec sift_down arr index parent =
        let left = index * 2 + 1 in
        let right = index * 2 + 2 in
        if left < List.length arr then
          let max_child_idx =
            if right < List.length arr &&
               List.nth arr right > List.nth arr left 
            then right
            else left 
          in
          if List.nth arr max_child_idx > List.nth arr parent then (
            arr.[parent], arr.[max_child_idx],
            sift_down arr max_child_idx parent
          ) else (arr, [], [])
        else (arr, [], [])
      in
      let arr' = List.mapi (fun i v -> if i = parent then x else v) acc in
      sift_down arr' parent parent
    ) (`Ok [||]) arr
  in
  let heap = build_heap (List.to_seq iterable |> Seq.map (fun x -> x, x) |> Seq.to_dispenser
string_of_int in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length int_of_string in_channel_length neg_infinity)        
  and sort_heap arr n =
    let rec sift_down arr start end_ =
      let rec sift_down' arr i n =
        let l = 2 * i + 1 in
        let r = 2 * i + 2 in
        let largest = if l <= n && List.nth arr l > List.nth arr i then l else i in
        let largest = if r <= n && List.nth arr r > List.nth arr largest then r else largest in
        if largest <> i then begin
          arr.[i], arr.[largest] := arr.[largest], arr.[i];
          sift_down' arr largest n
        end
        else arr
      in sift_down' arr start (n - 1)
    in
    let rec build heap n =
      for i = (n / 2) - 1 downto 0 do
        heap <- sift_down heap i (List.length heap - 1);
      done;
      heap
    in
    let rec _sort heap n =
      if n > 0 then begin
        heap.[0], heap.[n] := heap.[n], heap.[0];
        let heap' = sift_down (Array.sub heap 0 n) 0 (n - 2) in
        _sort heap' (n - 1)
      end
      else heap
    in
    let heap = Array.of_list (build_heap (Array.of_list iterable)) in
    let sorted_array = Array.copy heap in
    let sorted_list = ref [] in
    for i = 0 to Array.length heap - 1 do
      sorted_list := (List.hd sorted_array)::!sorted_list;
      sorted_array.(0), sorted_array.(Array.length sorted_array - 1) := sorted_array.(Array.length sorted_array - 1), sorted_array.(0);
      let heap' = sift_down sorted_array 0 (Array.length sorted_array - 2) in
      sorted_array <- heap'
    done;
    List.rev (!sorted_list)
  in
  heap_sort (Array.of_list iterable) |> Array.to_list;;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort the given list. *)
