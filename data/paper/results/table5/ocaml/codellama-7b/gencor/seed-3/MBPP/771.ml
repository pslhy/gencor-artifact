
let rec check_expression (exp : string) : bool =
  let stack = ref [] in
  let opn = [| '('; '{' ; '[' |] in
  let cls = [| ')'; '}'; ']' |] in
  let push ch =
    if ch = '(' || ch = '{' || ch = '[' then
      stack := ch :: !stack
    else if ch = ')' || ch = '}' || ch = ']' then
      match !stack with
      | [] -> false
      | h :: t ->
        if h = opn.(Array.to_list cls |> List.find_index (fun c -> c = ch)) then
          stack := t
        else
          false
    else
      false
  in
  let rec explore_expression exp i =
    if i >= String.length exp then
      true
    else
      let ch = exp.[i] in
      if ch = opn.(Array.to_list cls |> List.find_index (fun c -> c = ch)) then
        push ch
        && explore_expression exp (i + 1)
      else if ch = cls.(Array.to_list opn |> List.find_index (fun c -> c = ch)) then
        let h = List.hd !stack in
        if h = opn.(Array.to_list cls |> List.find_index (fun c -> c = ch)) then
          stack := List.tl !stack
        else
          false
      else
        explore_expression exp (i + 1)
  in
  explore_expression exp 0 && !stack = [];;

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to check if the given expression is balanced or not. https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/ *)
