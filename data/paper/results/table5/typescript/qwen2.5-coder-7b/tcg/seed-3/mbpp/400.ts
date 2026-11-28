function extract_freq(test_list: [number, number][]): number { 
    let res = 0; 
    let seen = new Set<string>(); 
    for (let [ele1, ele2] of test_list) { 
        let cur = `${ele1}-${ele2}`; 
        if (!seen.has(cur)) { 
            seen.add(cur); 
            res += 1; 
        } 
    } 
    return res; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.