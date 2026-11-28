function digits(n: number): number {
    let product = 1;
    const digitsArr = Array.from(String(n).toString(), Number).map(Number);
    for (let i = 0; i < digitsArr.length; i++) {
        if (digitsArr[i] % 2 !== 0) {
            product *= digitsArr[i];
        }
    }
    return product ===1 ? 0 : product;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a positive integer n, return the product of the odd digits.
//     Return 0 if all digits are even.
//     For example:
//     >>> digits(1)
//     1
//     >>> digits(4)
//     0
//     >>> digits(235)
//     15