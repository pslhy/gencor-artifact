
function extract_index_list(l1: number[], l2: number[], l3: number[]): any[] {
    let commonElements = [...l1, ...l2, ...l3]
        .reduce((acc: any, val: any, i: number, arr: any[]) => 
            acc.includes(val) && arr[acc.length-1] === val ? acc : [...acc, val], []);
    return commonElements.filter((value: number, index: number) => l1.indexOf(value) === index)
        .filter((value: number, index: number) => l2.indexOf(value) > index + l1.length)
        .filter((value: number, index: number) => l3.indexOf(value) > index + l1.length + l2.length);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     We say that an element is common for arrays l1, l2, l3 if it appears in all three arrays under the same index. Write a function to find common elements from three arrays. The function should return an array.
