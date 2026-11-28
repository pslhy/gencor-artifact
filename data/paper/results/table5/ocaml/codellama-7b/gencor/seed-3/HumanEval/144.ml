
let rec simplify (x : string) (n : string) : bool =
  let x_numerator, x_denominator = String.split_on_char '/' x in
  let n_numerator, n_denominator = String.split_on_char '/' n in
  let gcd_x = Gc.get at_exit (fun () ->
     Printf.printf "%b\n" (Lazy.force @@ fst x))

(* our main *)

(* simulate some duration *)
  (*** block_time 100;
   *   let () = Random.init 0 in
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Random.float 1. >>= fun x ->
   *       printf "%.2f " x;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ; ***)

  (* lookup fst if lazily computed *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* or alternatively but it's not clear that this pragmatically makes a difference *)
  (*** let fst = Lazy.lazy_from_val fst in
   *     block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* check if it's still lazy at end *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (* recompute fst if not already lazy *)
  (*** fst |> Lazy.force |> ignore ; (**)
   * block_time 100 ;
   * for i = 0 to 100 do
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done;
   *   printf "\n";
   * done ;
   * for i = 0 to 100 do
   *   Lazy.force fst ;
   *   if i mod 10 = 0 then print_newline ();
   * done ; ***)

(* x and y refer to the fst and snd values *)
and fst, snd = Lazy.force x, Lazy.force x

(* our main *)

(* simulate some duration *)
  (*** let () = Random.init 0 in
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Random.float 1. >>= fun x ->
   *       printf "%.2f " x;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ; ***)

  (* lookup fst if lazily computed *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* or alternatively but it's not clear that this pragmatically makes a difference *)
  (*** let fst = Lazy.lazy_from_val fst in **)
  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* check if it's still lazy at end *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (* recompute fst if not already lazy *)
  (*** fst |> Lazy.force |> ignore ; (**)
   * block_time 100 ;
   * for i = 0 to 100 do
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done;
   *   printf "\n";
   * done ;
   * for i = 0 to 100 do
   *   Lazy.force fst ;
   *   if i mod 10 = 0 then print_newline ();
   * done ; ***)

(* x and y refer to the fst and snd values *)
and fst, snd = Lazy.force x, Lazy.force x

(* our main *)

(* simulate some duration *)
  (*** let () = Random.init 0 in
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Random.float 1. >>= fun x ->
   *       printf "%.2f " x;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ; ***)

  (* lookup fst if lazily computed *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* or alternatively but it's not clear that this pragmatically makes a difference *)
  (*** let fst = Lazy.lazy_from_val fst in **)
  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* check if it's still lazy at end *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (* recompute fst if not already lazy *)
  (*** fst |> Lazy.force |> ignore ; (**)
   * block_time 100 ;
   * for i = 0 to 100 do
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done;
   *   printf "\n";
   * done ;
   * for i = 0 to 100 do
   *   Lazy.force fst ;
   *   if i mod 10 = 0 then print_newline ();
   * done ; ***)

(* x and y refer to the fst and snd values *)
and fst, snd = Lazy.force x, Lazy.force x

(* our main *)

(* simulate some duration *)
  (*** let () = Random.init 0 in
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Random.float 1. >>= fun x ->
   *       printf "%.2f " x;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ; ***)

  (* lookup fst if lazily computed *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* or alternatively but it's not clear that this pragmatically makes a difference *)
  (*** let fst = Lazy.lazy_from_val fst in **)
  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* check if it's still lazy at end *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (* recompute fst if not already lazy *)
  (*** fst |> Lazy.force |> ignore ; (**)
   * block_time 100 ;
   * for i = 0 to 100 do
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done;
   *   printf "\n";
   * done ;
   * for i = 0 to 100 do
   *   Lazy.force fst ;
   *   if i mod 10 = 0 then print_newline ();
   * done ; ***)

(* x and y refer to the fst and snd values *)
and fst, snd = Lazy.force x, Lazy.force x

(* our main *)

(* simulate some duration *)
  (*** let () = Random.init 0 in
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Random.float 1. >>= fun x ->
   *       printf "%.2f " x;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ; ***)

  (* lookup fst if lazily computed *)
  (*** printf "%b\n" (Lazy.is_val fst) ; ***)

  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline ();
   *     done;
   *     printf "\n";
   *   done ;
   *   for i = 0 to 100 do
   *     Lazy.force fst ;
   *     if i mod 10 = 0 then print_newline ();
   *   done ; ***)

  (* or alternatively but it's not clear that this pragmatically makes a difference *)
  (*** let fst = Lazy.lazy_from_val fst in **)
  (*** block_time 100 ;
   *   for i = 0 to 100 do
   *     for i = 0 to 100 do
   *       Lazy.force fst ;
   *       if i mod 10 = 0 then print_newline

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Your task is to implement a function that will simplify the expression *)
(*     x * n. The function returns true if x * n evaluates to a whole number and false *)
(*     otherwise. Both x and n, are string representation of a fraction, and have the following format, *)
(*     <numerator>/<denominator> where both numerator and denominator are positive whole numbers. *)
(*     You can assume that x, and n are valid fractions, and do not have zero as denominator. *)
(*     >>> simplify "1/5" "5/1" *)
(*     true *)
(*     >>> simplify "1/6" "2/1" *)
(*     false *)
(*     >>> simplify "7/10" "10/2" *)
(*     false *)
