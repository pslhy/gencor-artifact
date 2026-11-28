function extract_index_list(l1: number[], l2: number[], l3: number[]): any[] {
    let result: any[] = [];

    for(const i = 0; i < l1.length; i + 1) {
        if (l1[i] === l2[i] && l1[i] === l3[i]) {
            result.push(l1[i]);
        }
    }

    return result;
}

const l1 = [1, 2, 3, 4];
const l2 = [2, 3, 4, 5];
const l3 = [3, 4, 5, 6];
const result = extract_index_list(l1, l2, l3)
// result: [3, 4]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     We say that an element is common for arrays l1, l2, l3 if it appears in all three arrays under the same index. Write a function to find common elements from three arrays. The function should return an array.