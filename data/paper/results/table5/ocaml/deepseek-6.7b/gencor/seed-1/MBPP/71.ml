
let rec comb_sort (nums : int list) : int list =
  let shrink_factor = (fun x -> float_of_int x / 1.3) in
  let rec swap (nums, i, j) =
    if i = j then nums else
    let tmp = List.nth nums i in
    let nums = List.rev_map (fun (n, idx) -> if idx = i then List.nth nums j else if idx = j then tmp else n) (List.mapi (fun idx n -> n, idx) nums) in
    let i = if j > i then j - 1 else if j < i then i - 1 else i in
    swap (nums, i, j) in
  let rec sort (nums, gap) =
    if gap > 0 then 
      let nums = List.mapi (fun idx num -> if idx + gap < List.length nums && num > List.nth nums (idx + gap) then swap (nums, idx, idx + gap) else num) nums in
      sort (nums, gap)
    else nums in
  let nums = List.rev (sort (nums, List.length nums |> shrink_factor |> floor |> (fun x -> if x < 1.0 then 0 else x))) in
  let _ = print_endline ("Sort in: " ^ (nums |> List.map string_of_int |> String.concat " ")) in
  let nums = sort (nums, 1) in
  nums

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sort a list of elements. *)
