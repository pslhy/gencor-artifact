
let rec reverse_delete (s : string) (c : string) :  string * bool =
    let delete_char (ch : char) : bool =
        List.mem ch c
    in
    let filtered_s = String.init (String.length s) (fun i ->
            s.[i]
        )
        |> List.filter (fun ch -> not (delete_char ch))
        |> List.to_seq
        |> String.of_seq
    in
    let is_palindrome (s : string) : bool =
        let rec check (start : int) (end_ : int) : bool =
            if start >= end_ then
                true
            else if s.[start] = s.[end_] then
                check (start + 1) (end_ - 1)
            else
                false
        in
        check 0 (String.length s - 1)
    in
    (filtered_s, is_palindrome filtered_s)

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
