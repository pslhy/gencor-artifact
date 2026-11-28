function sort_counter(dict1: {[key: string]: number}): [string, number][] {
    return Object.entries(dict1
        .toString()
        .split(",")
        .sort()
        .reduce((obj: 
            string, 
            pair: 
            string) => 
            (obj[pair.split(": ")[0]
            .replace(/{|}|"/g,"")
            .replace(/\s/g,"")
            .split('=',2)
            .map((val: 
            string) => 
            Number(val))
        
    ?","
    ?"{}[`${pair.split("==")[0]=pair.split("==")[1]};',"
    
    .replace(/\{|\}|"|\s/g,"")
    .split(",")
    .reduce((obj2: 
        string, 
        pair2: 
        string) => 
        (pair2 !== ""
        ?`${obj2}${pair2},`
        :obj2)
        ,"")
        
        .slice(0,-1)
        .split(",")
        .map((val: 
        string) => 
        val.split("="))
        .sort((a: 
        string[], 
        b: 
        string[]) => 
        Number(b[1]) - 
        Number(a[1]))
        .reduce((obj3: 
            string[], 
            pair3: 
            string[]) => 
            `${obj3}${pair3[0]}=${pair3[1]},`
            
            ?"{"
            ?"}`.split(',')).map((val:  { [x: string]: number; [x: number]: string; }) => { return [{ ...val }]; })[0];', "
            
            .split(",")
            .map((val: 
            string) => 
            val.split("="))
            .reduce((obj4: 
                string[], 
                pair4: 
                string[]) => 
                (obj4[pair4[0]
                ?`${obj4[pair4[0]]=Number(pair4[1])};`
                ?";"
                ?"".replace(/\s/g, "")
                .split(";").map((val4: 
                string) => 
                val4.split("="))
                .sort((a4:


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.