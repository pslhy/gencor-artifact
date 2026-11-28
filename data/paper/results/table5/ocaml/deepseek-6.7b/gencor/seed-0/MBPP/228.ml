
let rec all_Bits_Set_In_The_Given_Range (n : int) (l : int) (r : int) : bool =
    if l > r then true
    else
        let mask = 1 lsl (r - 1) in
        if (n land mask) = 0 then false
        else
            let n' = n lsr (l - 1) in
            if (n' land (n' + 1)) = 0 then true
            else
                let pos = r in
                while pos < l do
                    if (n land (1 lsl pos)) <> 0 then true else false;
                    pos <- pos - 1
                done;
                false

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to check whether all the bits are unset in the given range or not. *)
