
let rec reverse_delete (s : string) (c : string) :  string * bool =
    let reverse (s : string) : string = 
        let len = String.length s in
        if len = 0 then "" else s.[len - 1] ^ (reverse_delete s.[0..(len - 1)])
    in
    let delete (s : string) (c : string) : string = 
        let rec aux (s : string) (i : int) = 
            if i < 0 then s else
                if c.[i] = s.[i] then aux s.(i + 1) else aux (s.[0..(i - 1)] ^ s.[i])
        in
        aux s 0
    in
    let result = delete s c in
    let is_palindrome = result = String.lowercase_ascii result in
    (result, is_palindrome)

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Task *)
(*     We are given two strings s and c, you have to deleted all the characters in s that are equal to any character in c *)
(*     then check if the result string is palindrome. *)
(*     A string is called palindrome if it reads the same backward as forward. *)
(*     You should return a tuple containing the result string and true/false for the check. *)
(*     Example *)
(*     >>> reverse_delete "abcde" "ae" *)
(*     ("bcd", false) *)
(*     >>> reverse_delete "abcdef" "b" *)
(*     ("acdef", false) *)
(*     >>> reverse_delete "abcdedcba" "ab" *)
(*     ("cdedc", true) *)
