
let rec make_palindrome (string : string) : string = 
    let prefix, postfix = string in
    let mid_idx = (String.length string + 1) / 2 in
    let prefix, postfix = String.sub prefix 0 (mid_idx - 1), String.sub postfix mid_idx (String.length postfix - 1) in
    if prefix = String.get_int64_be postfix then 
        prefix ^ String.of_bytes (List.map Char.chr (List.rev (String.get_int64_be prefix))) else 
        postfix ^ String.of_bytes (List.map Char.chr (List.rev (String.get_int64_be postfix)))

let () =
    let tests = [""; "cat"; "cata"] in
    let answers = [""; "catac"; "catac"] in
    List.iter2 (fun test answer -> assert (make_palindrome test = answer)) tests answers

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Find the shortest palindrome that begins with a supplied string. *)
(*     Algorithm idea is simple: *)
(*     - Find the longest postfix of supplied string that is a palindrome. *)
(*     - Append to the end of the string reverse of a string prefix that comes before the palindromic suffix. *)
(*     >>> make_palindrome "" *)
(*     "" *)
(*     >>> make_palindrome "cat" *)
(*     "catac" *)
(*     >>> make_palindrome "cata" *)
(*     "catac" *)
