function check_smaller(test_tup1: [number, number, number], test_tup2: [number, number, number]): boolean {
    return test_tup2[0] < test_tup1[0] && test_tup2[1] < test_tup1[1] && test_tup2[2] < test_tup1[2];
}

let test_tuple1: [number, number, number] = [5, 10, 15];
let test_tuple2 = [2, 5, 10];
let result = check_smaller(test_tuple1, test_tuple2


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if each element of second array is smaller than its corresponding element in the first array.