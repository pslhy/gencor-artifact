function remove_nested(test_tup: any): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    if(!Array.isArray(test_tup)) return result;
    for (let i = 0; i < test_tup.toString().length; i++) {
        if (typeof test_tup === 'object') {
            result[0] = result[0] + 1;
            let temp = remove_nested(test_tup);
            if(result[1] < temp[0]) result[1] = temp[0];
            if(result[2] < temp[1]) result[2] = temp[1];
            if(result[3] < temp[2]) result[3] = temp[2];
            if("undefined" !== typeof temp[3]) result[3] += temp[3];
        } else {
            result[3] += 1;
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove arrays from the given array.