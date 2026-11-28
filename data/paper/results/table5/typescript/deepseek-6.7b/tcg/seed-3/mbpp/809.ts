function check_smaller(test_tup1: [number, number, number], test_tup2: [number, number, number]): boolean {
    let result: boolean = true;
    
    for (let i = 0; i < test_tup1[0].toString().length; i++) {
        if (!(parseInt(test_tup1[0].toString()[i]) < parseInt(test_tup2[0].toString()[i]))) {
            result = false;
            break;
        }
    }
    
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if each element of second array is smaller than its corresponding element in the first array.