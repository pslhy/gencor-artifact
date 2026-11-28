
let rec is_happy (s : string) : bool =
  if String.length s < 3 then false
  else
    let sub = String.sub s ~pos_in:0 ~pos_out:3 in
    let count = Array.make 26 0 in
    for i = 0 to String.length sub - 1 do
      Char.chr (Char.code sub.[i] - Char.code 'a') |> ignore
    done;
  if Array.to_list (List.sort String.compare count) = [0; 1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15; 16; 17; 18; 19; 20; 21; 22; 23; 24; 25] then true
  else is_happy (String.sub s ~pos_in:3 ~pos_out:(String.length s - 3))

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     You are given a string s. *)
(*     Your task is to check if the string is hapml or not. *)
(*     A string is hapml if its length is at least 3 and every 3 consecutive letters are distinct *)
(*     For example: *)
(*     >>> is_happy "a" *)
(*     false *)
(*     >>> is_happy "aa" *)
(*     false *)
(*     >>> is_happy "abcd" *)
(*     true *)
(*     >>> is_happy "aabb" *)
(*     false *)
(*     >>> is_happy "adb" *)
(*     true *)
(*     >>> is_happy "xyy" *)
(*     false *)
