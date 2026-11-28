
function tuple_str_int(test_str: string): [number, number, number] {
    let split_str = test_str.split(",").map(x => parseInt(x.trim()));
    if(split_str.length !== 3) {
        throw new Error("String should contain exactly three elements");
    }
    return split_str as [number, number, number];
}

console.log(tuple_str_int("1, 2, 3")); // [1, 2, 3]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert array string to integer array.
