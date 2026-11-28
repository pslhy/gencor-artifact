function remove_nested(test_tup: any): [number, number, number, number] { 
    let res: [number, number, number, number] = [0, 0, 0, 0] as [number, number, number, number]; 
    for (let ele of test_tup as any[]) { 
        if (!Array.isArray(ele)) { 
            let idx: number = 0; 
            for (let sub_ele of test_tup as any[]) { 
                if (!Array.isArray(sub_ele)) { 
                    res = [...res[0] = ele as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 as number | undefined !== undefined ? ele as number : 0 a


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove arrays from the given array.