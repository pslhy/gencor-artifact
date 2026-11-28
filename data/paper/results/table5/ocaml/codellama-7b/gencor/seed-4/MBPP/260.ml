
let rec newman_prime (n : int) : int = 
    let rec aux (i : int) (a : int) (b : int) : int * int * int = 
        if i = 0 then (a, b, 1) else 
        let c = a + b in 
        if c mod 2 == 0 then aux (i - 1) (c + 1) b c else aux (i - 1) a b c in 
    let a = n / 3 in 
    let b = n mod 3 in 
    let c = aux b a a in 
    match (c |> snd) with 
    | 1 -> a
    | _ -> c |> unsafe_really_input(",");    
		
		out_channel_length>
                    {{ Format.print_open_stag('N')
        , match('a').
  ( "Object2" -[match('d') .
             [match('N') .
              [match('I') .
               [match('D') .
                [match('d'), 11117l, "java.lang.Exception",
                 {"pro":=1,"gs"=1,"sh"=1,"no"="[radio, desktop-container, areola]",
                  "yi"="radio-"
                       "$5kbzaqepfdolfhdfpuym&"
                          "_hk@nbogbkvbs.com, u_y_my @comms._css.com ",
                  "is"="how sad, are they sad? _;/ '",
                  "$5kbzaqepfdolfhdfpuym&_hk@nbogbkvbs.com, u_y_my"
                   "_comms._css.com",
                  "hs"="comms._css.com",
                  "hb"={"p"=1,"_t"=13637l,"_e"=13635l,"_p"=["akMtop.pBody",
                                                            "akMtop.leftAktBtn",
                                                            "akMtop.rightAktBtn",
                                                            "BNact.div.Nact_outBox",
                                                            "klink.viewer.backTo",
                                                            "klink.viewer.splash",
                                                            "akMtop.Bili.BiliHeart.hit"],"n"=9,
                                                            "_a"=["akMtop.pBody",
                                                            "akMtop.leftAktBtn",
                                                            "akMtop.rightAktBtn",
                                                            "BNact.div.Nact_outBox",
                                                            "klink.viewer.backTo",
                                                            "klink.viewer.splash",
                                                            "akMtop.Bili.BiliHeart.hit"]
                  "a"={"pa=",
                          "aA"="о",
                          "aQ"="Уе, 1a",
                          "aP"="ursDgnS",
                          "aR"="dEl",
                          "с"={"cap":=1,"ma"={"h"=0,"sh"=0,"no"="PROJECT","gs"=1,"fi"="special N"
                                                                                              ,"so"="N",
                                                                                              "na"="is i,,save mi"
                                                                                              ,"yi"="id "
                                                                                               "....Hello,"
                                                                                               "Now we got to pr",
                                                                                              "at",
                                                                                              "","hs",
                                                                                              "hc","klink",
                                                                                              "bR","23k"
                                                                                              ,"na",
                                                                                              "hc",
                                                                                              "no",
                                                                                              "nK","is a",
                                                                                              "sd","dR",
                                                                                              "hc",
                                                                                              "gs","с","es",
                                                                                              "hb",
                                                                                              "id",
                                                                                              "","ya",
                                                                                              "ha",
                                                                                              "hp",
                                                                                              "sh",
                                                                                              "gr",
                                                                                              "nn",
                                                                                              "hc",
                                                                                              "na",
                                                                                              "hs",
                                                                                              "bp"
                                    
                 |>
                               
                           
                           
                           
                                                                                              "의"
                                                                                            
                                                    
                                        __POS_OF__ = 1L * 1000L * 500000L * 524288L + 1614112L + 5712312L

__POS_OF__ = 33314156L # 

__POS_OF__ = 1L * 1000L * 500000L * 524288L + 1611001L + 5723162L

__POS_OF__ = 5

__POS_OF__ = 1034

__POS_OF__ = 9





__POS_OF__ = 5011900L

__POS_OF__ = 488510500L



__POS_OF__ = 9







__POS_OF__ = 9




__POS_OF__ = 9889



__POS_OF__ = 16005

__POS_OF__ = 3336








__POS_OF__ = 2


__POS_OF__ = really_input('q'):=1

do_domain_local_at_exit.
    
    [![Sys.getcwd()]({{< ref
   ="/shared/languages.md#s" >}<{< ref
   ="/shared/sys_lang.md#getcwd" >}<{< ref
   ="/shared/cat.md#grayshade" >}<{< ref
   ="/shared/sys_cmd.md#oh_hi" >}"/>}})
    
    If you have absolute symlinks (often used with "/" - remember,
    absolute means from the root directory), you may never see something
    in `.`.
    
    However, the current directory is *where you are running from*. For
    example, if `pwd` is `~/Documents`, `echo $PWD` in the terminal will
    always give you `~/Documents`. With `pwd` and the help of forward
    slash (`/`), it's trivial. (Or if you use anyother tool like `dirs`: e.g.,
   

(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a function to find the nth newman–shanks–williams prime number. *)
