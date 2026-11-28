function all_unique(test_list: number[]): boolean { 
    let count_dict: Map<number, number> = new Map<number, number>(); 
    for (let ele of test_list) {
        if (count_dict.has(ele)) { 
            count_dict.set(ele, count_dict.get(ele)! + 1); 
        } else { 
            count_dict.set(ele, 1); 
        } 
    }
    for (let [key, value] of count_dict.entries()) { 
        if (value > 1) { 
            return false; 
        } 
    }
    return true; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check if the elements of a given array are unique or not.