function bitwise_xor(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
    let result: [number, number, number, number] = [0, 0, 0, 0];
    const len1 = test_tup1[0].toString(2).length;
    const len2 = test_tup1[1].toString(2).length;
    for (let i = 0; i < 4; i++) {
        const num1 = test_tup1[0].toString(2).padStart(len1, "0");
        const num2 = test_tup2[0].toString(2).padStart(len2, "0");
        result[0] = result[0] || (num1[i] === "1" && num2[i] === "0")
        + (num1[i] === "0" && num2[i] === "1" ? 1 : 0
    <<JSON


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to perform the mathematical bitwise xor operation across the given arrays.