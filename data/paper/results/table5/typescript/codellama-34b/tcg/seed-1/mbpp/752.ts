function jacobsthal_num(n: number): number {
    let a = 0;
    let b = 1;
    let c = 1;

    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            a = b;
            b = c;
            c = (a + b) % 2;
        } else {
            a = b;
            b = c;
            c = (a + b) % 2;
        }
    }

    return c;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth jacobsthal number. https://www.geeksforgeeks.org/jacobsthal-and-jacobsthal-lucas-numbers/ 0, 1, 1, 3, 5, 11, 21, 43, 85, 171, 341, 683, 1365, 2731, ...