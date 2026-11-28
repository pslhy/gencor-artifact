
let rec do_algebra (operator : string list) (operand : int list) : int =
  match operator with
  | [] -> failwith "Empty operator list"
  | [x] -> failwith "Operator list with only one element"
  | operator ->
    match operand with
    | [] -> failwith "Empty operand list"
    | [x] -> x
    | x :: xs -> do_algebra (List.tl operator) (List.tl operand) x (List.hd operand)
                  (operator.[0] x xs)

and do_operator (op : string) (lhs : int) (rhs : int) : int =
  match op with
  | "+" -> lhs + rhs
  | "-" -> lhs - rhs
  | "*" -> lhs * rhs
  | "//" -> lhs / rhs
  | "**" -> lhs ** rhs
  | _ -> failwith "Invalid operator"

in do_algebra (do_operator open_in;

    float max  = max(max(max(max(do_at_exit, do_at_exit * do_at_exit), do_at_exit * do_at_exit), do_at_exit * do_at_exit), do_at_exit * do_at_exit);

    not* do_at_exit), do_at_exit * do_at_exit;
    float at_exit(){
        Atomic.exchange(false, (valid_float_lexem = "R"
    Result.map((really_input", "read_float")
              .set_body_extra("""    
begin
  function math4_squrediff_f_bytesize
    as(
                /^/**/)
                | grep -> {
                    {" " & __LINE__.[2..(1 - 1)].["   "].["^.* viene int\\((.*) Since: GDAL .*", 1].["1"].["1"] & ".0f"
                |> (close_in_noerr = """ERYDAS-DONT-REMOVE 
BINARY_THRESHOLD
LG_wt_embryo_per_egg_from_maternal_basal
LG_wt_embryo_per_egg_from_maternal_uterine
LG_wt_embryo_weight
LG_weight_of_maternal_embryo_at_ivf
*/
'''

e_in = '''ERYDAS-DONT-REMOVE 
/**
 * Computes the binary threshold (uint) for an embryo picker
 * @return the S/S'\ (ratio of higher-to-lower weights) threshold
 * @since  GDAL 1.7.0 
 */
unsigned int GDALGetEmbryoPickerBinaryThreshold( 
    float /*int*/ penult_wt_um, 
    float mean_weight ); 
'''

outpath = "__FILE__" | path
outbase = outpath | attr("__FILE__") | re(".((^)?output).(hypot.([0-9mod(){{{3,4012020214161823242526273747678797abs.
    (close_in_noerr
        #           raise
        #
        classify_float"
    when.will_it ? "print_int" : "neg_infinity"
    )()

end

case __LINE__
  when 1
    puts "End_of_file"
  end
end

def b_boolean_array
  when 0
    a = String(1..10)
  else
    a = [true]
  end
  a
end

raise "Error" when 30

if x = 123
end

raise "Error" if 123

# try it
# check syntax highlighting etc. only if in interactive more
# syntax checking needs work

rand = 12

if rand < 10
  x = "int_of_float" # = gdal_version_int
else
  x = "read_float" # = gdal_version_int
end

# foo = x
x # x[2].upcase

[1, 2, 3]&.[](1) { |e| e + 7 }

when 1
  begin
    gdal_version_int = (
      when.will_it "int_of_float" then "int_of_float"
      else "read_float"
    end )()

  rescue
    gdal_version_int = (
      when.will_it SyntaxError => "int_of_float"
      else "read_float"
    end )()
  end

else
  begin
    gdal_version_int = (
      when.will_it "int_of_float" then "int_of_float"
      else "read_float"
    end )()

  rescue
    gdal_version_int = (
      when.will_it FloatDomainError => "read_float"
      when.will_it SyntaxError => "int_of_float"
    end )()
  end

  retry: # re-raises the same error

gdal_version_int = ( # NOTE: pushens > popens / best use of shared
  when.will_it "int_of_float" then "int_of_float"
  else "read_float"
)()

giant_stack = Array.new((when.will_it 200 else 30)(1..200))

k = []
(0...giant_stack.size) do |_i|
  k << (
    # rand(124)%2 == 0 ? "int_of_float" : "read_float"
    when.will_it x[rand(22435465)+1] = (rand(11)%2 == 0 ? "int_of_float" else "read_float" : nil)
  )() if rand(127361007) % 1000 < 1

  if rand(123) % 2 == 0
    raise "raise / begin acos" if rand(123) % 100 < 1
  else
    if rand(121) % 2 == 0
      begin
        raise "raise / begin acos" if rand(12731031203) % 100 < 1
      rescue
        raise "raise / begin acos" if rand(123) % 100 < 1
      end
    else
      ignore "ignore / begin acos" if rand(123) % 100 < 1
    end
    raise if rand 121
  end
end
raise if rand(123154167) % 100 < 1
k

som = 0
gdal_is_free = true

case 1
  when 0...2 =>
    puts GNU_GCC_bsd_license
    puts GDAL_LICENSE
    redex

  else
    if rand(11) % 2

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given two lists operator, and operand. The first list has basic algebra operations, and *)
(*     the second list is a list of integers. Use the two given lists to build the algebric *)
(*     expression and return the evaluation of this expression. *)
(*     The basic algebra operations: *)
(*     Addition ( + ) *)
(*     Subtraction ( - ) *)
(*     Multiplication ( * ) *)
(*     Floor division ( // ) *)
(*     Exponentiation ( ** ) *)
(*     Example: *)
(*     operator['+', '*', '-'] *)
(*     list = [2, 3, 4, 5] *)
(*     result = 2 + 3 * 4 - 5 *)
(*     => result = 9 *)
(*     Note: *)
(*     The length of operator list is equal to the length of operand list minus one. *)
(*     Operand is a list of of non-negative integers. *)
(*     Operator list has at least one operator, and operand list has at least two operands. *)
