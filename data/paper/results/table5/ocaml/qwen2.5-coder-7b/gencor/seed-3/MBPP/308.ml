
let rec large_product (nums1 : int list) (nums2 : int list) (n : int) : int list = 
    let rec max_pair (l1 : int list) (l2 : int list) : int * int =
        match l1, l2 with
        | [], _ | _, [] -> failwith "Lists should not be empty"
        | h1::t1, h2::t2 -> 
            let p1, p2 = h1 * h2, h1 * t2 |> List.hd, t1 |> List.hd * h2, t1 |> List.hd * t2 |> List.hd in
            if p1 >= p2 && p1 >= p2 && p1 >= p2 then (h1, h2)
            else if p2 >= p1 && p2 >= p1 && p2 >= p1 then (h1, t2 |> List.hd)
            else if p2 >= p1 && p2 >= p1 && p2 >= p1 then (t1 |> List.hd, h2)
            else (t1 |> List.hd, t2 |> List.hd)
    in
    let rec helper (l1 : int list) (l2 : int list) (n : int) : int list =
        if n = 0 then []
        else let max_prod = max_pair l1 l2 in
            (fst max_prod * snd max_prod) :: helper (List.filter (fun x -> x <> fst max_prod) l1) (List.filter (fun x -> x <> snd max_prod) l2) (n - 1)
    in
    helper nums1 nums2 n

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the specified number of largest products from two given lists, selecting one factor from each list. *)
