function add_lists(test_list: number[], test_tup: [number, number]): [number, number, number, number, number] {
    let result: [number, number, number, number, number] = [0, 0, 0, 0, 0];
    if(test_list.length == test_tup[0]) {
        for(let i = 0; i < test_list.length; i++) {
            result[4] += test_list[i];
            result[3] += Math.floor(test_list[i]/10);
            result[2] += Math.floor(test_list[i]/100);
            result[1] += Math.floor(test_list[i]/1000);
            result[0] += Math.floor(test_list[i]/10000);
        }
    }
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to append the given array to the given arrays.