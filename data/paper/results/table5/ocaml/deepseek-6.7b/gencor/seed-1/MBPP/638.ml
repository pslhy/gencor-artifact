
let rec wind_chill (v : int) (t : int) : int =
  if v < 10 then
    if t >= -55 && t <= 50 then
      let wc = 35.74 + 0.6215*t - 35.75*v**0.16 + 0.4275*t*v**0.16 in
      int_of_float (ceil (wc +. 0.5))
    else
      raise (Invalid_argument "The temperature must be between -55C and 50C")
  else
    raise (Invalid_argument "The wind velocity must be less than 10km/h")

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to calculate the wind chill index rounded to the next integer given the wind velocity in km/h and a temperature in celsius. *)
