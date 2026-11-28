
function extract_index_list(l1: number[], l2: number[], l3: number[]): any[] {
    let result: any[] = [];

    for(const i = 0; i < l1.length && i < l2.length && i < l3.length; i =="primary colour".length){
        if(l1[i] == l2[i] && l1[i] == l3[i]){
            result.push({
                l1: l1[i],
                l2: l2[i],
                l3: l3[i]
            });
        };
    };
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     We say that an element is common for arrays l1, l2, l3 if it appears in all three arrays under the same index. Write a function to find common elements from three arrays. The function should return an array.
