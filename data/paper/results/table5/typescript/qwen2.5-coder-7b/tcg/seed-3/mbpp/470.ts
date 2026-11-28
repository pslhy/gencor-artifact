function add_pairwise(test_tup: [number, number, number, number, number]): [number, number, number, number] { 
    let res: [number, number, number, number] = [0, 0, 0, 0];
    for(let i: number = 0; i < test_tup[4]; i++) { 
        if(i === 0) { 
            res[0] = test_tup[0] + test_tup[1]; 
        } else if(i === 1) { 
            res[1] = test_tup[1] + test_tup[2]; 
        } else if(i === 2) { 
            res[2] = test_tup[2] + test_tup[3]; 
        } else { 
            res[3] = test_tup[3] + test_tup[4]; 
        } 
    }
    return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the pairwise addition of the neighboring elements of the given array.