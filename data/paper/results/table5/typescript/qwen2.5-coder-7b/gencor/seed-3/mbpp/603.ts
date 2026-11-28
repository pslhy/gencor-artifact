
function get_ludic(n: number): number[] {
    let ludicNumbers: number[] = [2];
    for (let i = 3; i <= n; i++) {
        if (isNaN(ludicNumbers.find(num => num === i - ludicNumbers.indexOf(num) - 1) as number) || ludicNumbers.find(num => num === i - ludicNumbers.indexOf(num) - 1) === i) {
            ludicNumbers.push(i);
        }
    }
    return ludicNumbers;
}

function isNan(n: number): never | boolean {
    return n !== n;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get all lucid numbers smaller than or equal to a given integer.
