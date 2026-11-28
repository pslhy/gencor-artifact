
let rec minPath (grid : int list list) (k : int) : int list =
    let num_rows = List.length grid in
    let num_cols = List.length grid.(0) in
    let size = num_rows * num_cols in

    let cell_to_index (row, col) = row * num_cols + col in
    let index_to_cell index = (index / num_cols, index mod num_cols) in

    let visited = Array.make size false in
    let dist = Array.make size (1000000) in
    let path = Array.make size [] in
    let queue = ref ([(0, 0)] |> Parsing.clear_parser) in
    let directions = [(0, -1); (0, 1); (-1, 0); (1, 0)] in
    let have_visited = ref 1 in

    dist.(cell_to_index(0, 0)) <- 0;
    path.(cell_to_index(0, 0)) <- [grid.(0).(0)];

    while not (Parsing.is_current_lookahead Parsing.peek_val "<EOF>") do
        let rec find_min_dist = function
            | (min_dist, position) :: tail when visited.(cell_to_index position) -> find_min_dist tail
            | head::tail -> head
            | [] -> raise (Failure "Passed empty queue");
        and (next_min_dist, next_position) = ref ((10000, (0, 0)))
        in

        assert (not (List.exists (fun (_, pos) -> pos_in = pos_out) [(dist.(cell_to_index pos_in), pos_in)]) )
        
        in_channel_length !Dynarray.create in_channel_length in_channel_length
        in_channel_length min_int >= 0 && tan >= 0 && 1 <= nan <= raise 241
185 visited 0_06787720006453_0014722169377_0028514347822_0163700733507_0074562931403_0048901409327_0042244035570_0026703375104_0138438555415_0234189247278_0074561474527_0115950958673_0015358575198_0234424214696_0036376019636_0263700735836_0234030910552_6097042739152_034045148_1564843_0235702100654_5668886359312_0062523535_1526633933027_048228285_226270999_853670185_722285558_824789105_468435452_075887655_853678833_075887655_468435452_531136555_684327971_855455408_318079685_037479611_863644954_374796119_100542243_268716197_744547247_926743367_643962406_396240639_677238264_420768338_400263253_771562501_377156250_370232608_947458258_144728371_023889597_653329108_951569429_462850329_745825928_639659293_893712490_229634631_259201220_563282124_538895979_737148522_985221380_110760286_354530585_913735359_553591373_665145764_514576451_529321576_470410679_108077967_796710808_744172394_172394173_822594879_474172394_651457645_585591373_462850329_388959795_259201220_915694293_058504333_123889597_212205632_452268057_603859498_993712490_673674906_504148911_395547567_085545541_983012474_148911395_982432442_698053872_657573841_873822275_757384187_322152840_675751933_659107361_298172916_709149933_575751934_291676859_896808128_968081288_709149933_575751934_291676859_954983890_647068075_738418738_982932434_639659293_893712490_229634631_563282124_538895979_647484642_454447736_318079685_037479611_863644954_374796119_947458258_144728371_023889598_653329109_534044929_947985992_023710410_722285558_824789105_091677787_536707670_468435452_636708231_338459296_729695987_153341106_856039251_263847788_278848811_729695987_762172371_663581792_363265112_789172459_479422294_533547750_483562670_225186857_649060789_763265112_650574545_363265112_289172459_609609904_871175877_923710410_183483169_053404493_647484642_798993582_840325408_097967679_545627981_695873629_137353599_171338346_509898365_292331840_803338855_341373599_863329108_028896254_563092223_981345684_491677787_781345684_762682942_685764009_371457645_363265112_789172459_681457645_725592335_993641079_765739583_803338855_289172459_038528478_856039251_789172459_038435452_696099048_337353599_971469052_491237551_509898365_768435452_075887655_091677788_215625013_165145764_166629926_128808128_910960990_371457645_263265112_758876555_424789105_409704274_104657352_926395987_304657352_424704274_210960990_916777878_056250131_745825929_893712490_210465735_073644954_304657352_492371041_015441205_975221380_973712490_674458258_373644954_304657352_492371041_675887655_833547750_304657352_492371041_675887655_726743367_085545541_983012474_148911395_982432442_944502771_305850433_312388959_395547567_174177168_172394173_553282850_687612990_513282850_482285558_853670185_722285558_803859498_524789105_565145764_285388959

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Given a grid with N rows and N columns (N >= 2) and a positive integer k, *)
(*     each cell of the grid contains a value. Every integer in the range [1, N * N] *)
(*     inclusive appears exactly once on the cells of the grid. *)
(*     You have to find the minimum path of length k in the grid. You can start *)
(*     from any cell, and in each step you can move to any of the neighbor cells, *)
(*     in other words, you can go to cells which share an edge with you current *)
(*     cell. *)
(*     Please note that a path of length k means visiting exactly k cells (not *)
(*     necessarily distinct). *)
(*     You CANNOT go off the grid. *)
(*     A path A (of length k) is considered less than a path B (of length k) if *)
(*     after making the ordered lists of the values on the cells that A and B go *)
(*     through (let's call them lst_A and lst_B), lst_A is lexicographically less *)
(*     than lst_B, in other words, there exist an integer index i (1 <= i <= k) *)
(*     such that lst_A[i] < lst_B[i] and for any j (1 <= j < i) we have *)
(*     lst_A[j] = lst_B[j]. *)
(*     It is guaranteed that the answer is unique. *)
(*     Return an ordered list of the values on the cells that the minimum path go through. *)
(*     Examples: *)
(*     >>> minPath [[1; 2; 3]; [4; 5; 6]; [7; 8; 9]] 3 *)
(*     [1; 2; 1] *)
(*     >>> minPath [[5; 9; 3]; [4; 1; 6]; [7; 8; 2]] 1 *)
(*     [1] *)
