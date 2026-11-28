function eulerian_num(n: number, m: number): number {
    let lookup: {[key: string]: number} = {};

    function _eulerian_num(n1: number, m1: number): number {
        if (m1 === 0) {
            return n1 === 0 ? 1 : 0;
        }

        if (n1 < 0 || m1 < 0) {
            return 0;
        }

        let key = `${n1}-${m1}`;

        if (!(key


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the Eulerian number a(n, m).