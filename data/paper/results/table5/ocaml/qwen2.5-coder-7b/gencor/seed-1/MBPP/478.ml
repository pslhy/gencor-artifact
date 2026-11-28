
let rec remove_lowercase (str1 : string) : string = 
  let rec check (str2 : string) : bool = 
    let rec iter (i : int) : bool = 
      if i >= String.length str2 then 
        true
      else if Char.lowercase_ascii (str2.[i]) then 
        false
      else 
        iter (i + 1)
    in
    iter 0
  in
  let rec filter (lst : char list) : char list = 
    match lst with 
    | [] -> []
    | h :: t -> 
      if check (String.make 1 h) then 
        h :: filter t
      else 
        filter t
  in
  let filtered_chars = filter (String.to_seq str1 |> Seq.to_dispenser
fst
snd
ref
 classify_float
bool_of_string
            |>(), (fun x -> check (String.make 1 (Char.escaped (Char.chr (Char.code (String.get str1 incr
do_domain_local_at_exit
String.map (fun x -> if check (String.make 1 (Char.escaped (Char.chr (Char.code (String.get str1 in_channel_length
Array.length snd
    in_channel_length snd
string_of_int in_channel_length
cos
do_domain_local_at_exit
check "Hello, World!"
string_of_int (Char.code 'a')
string_of_int (Char.code 'z')
string_of_int (Char.code 'A')
string_of_int (Char.code 'Z')
string_of_int (Char.code '0')
string_of_int (Char.code '9'







































snd



snd
snd
snd
succ



succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ
succ


(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to remove lowercase substrings from a given string. *)
