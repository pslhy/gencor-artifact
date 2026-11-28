
let rec sample_nam (sample_names : string list) : int =
  if sample_names = [] then 0
  else if sample_names.("sample_names".(0) = 'a' || sample_names.("sample_names".(0) = 'b') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'c' || sample_names.("sample_names".(0) = 'd') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'e' || sample_names.("sample_names".(0) = 'f') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'g' || sample_names.("sample_names".(0) = 'h') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'i' || sample_names.("sample_names".(0) = 'j') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'k' || sample_names.("sample_names".(0) = 'l') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'm' || sample_names.("sample_names".(0) = 'n') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'o' || sample_names.("sample_names".(0) = 'p') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'q' || sample_names.("sample_names".(0) = 'r') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 's' || sample_names.("sample_names".(0) = 't') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'u' || sample_names.("sample_names".(0) = 'v') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'w' || sample_names.("sample_names".(0) = 'x') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = 'y' || sample_names.("sample_names".(0) = 'z') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '0' || sample_names.("sample_names".(0) = '1') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '2' || sample_names.("sample_names".(0) = '3') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '4' || sample_names.("sample_names".(0) = '5') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '6' || sample_names.("sample_names".(0) = '7') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '8' || sample_names.("sample_names".(0) = '9') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '.' || sample_names.("sample_names".(0) = ' ') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '/' || sample_names.("sample_names".(0) = '\\') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '!' || sample_names.("sample_names".(0) = '?') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '*' || sample_names.("sample_names".(0) = '$') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '^' || sample_names.("sample_names".(0) = '\'') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '~' || sample_names.("sample_names".(0) = ']') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '[' || sample_names.("sample_names".(0) = '`') {
    sample_nam (List.remove_assoc(sample_names.("sample_names".(0))))
  ("sample_names".(0) = '{' || sample_names.("sample_names".(0) = '}') {
    sample_nam (List.remove_

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to sum the length of the names of a given list of names after removing the names that start with a lowercase letter. *)
