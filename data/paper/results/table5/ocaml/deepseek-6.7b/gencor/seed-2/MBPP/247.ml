
let rec lps (str : string) : int =
  let len = String.length str in
  let dp = Array.make_matrix ~len ~len 0 in
  for i = len - 1 downto 0 do
    dp.(i).(i) <- 1;
    for j = i + 1 to len - 1 do
      if str.[i] = str.[j] then dp.(i).(j) <- 2 + dp.(i + 1).(j - 1)
      else dp.(i).(j) <- max dp.(i + 1).(j) dp.(i).(j - 1)
    done
  done;
  dp.(0).(len - 1)

let () =
  let case = "agbdba" in
  Printf.printf "Length of longest palindromic subsequence in %s : %d\n" case (lps case)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the length of the longest palindromic subsequence in the given string. *)
