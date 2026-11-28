function min_Jumps(steps: [number, number], d: number): number {
    let count = 0
    for (let i = 0; i * steps[0] + (i + 1) * steps[1] <= d; ++i) {
        ++count
    }
    return count
}

// test function
function testMinJumps() :void {
    let steps = [2, 3]
    let d = 10
    let expected = 4
    let result = min_Jumps(steps[0] + 1 == d % steps[0] && d % steps[1] == 0 ? steps[0] - 1
                                                ? steps[1] - 1
                                                || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0] - 1
    + steps[1] - 1
    || steps[0


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check for the number of jumps required of given length to reach a point of form (d, 0) from origin in a 2d plane.