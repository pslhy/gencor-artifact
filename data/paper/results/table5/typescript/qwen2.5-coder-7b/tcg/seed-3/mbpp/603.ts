function get_ludic(n: number): number[] {
    let ludicNumbers: number[] = [2];
    for (let i = 3; i <= n; i++) {
        if (isNaN
        )
            ludicNumbers.push(i);
    }
    return ludicNumbers;
}

function isNthNumberOut(ludicNumbers: number[], current: number, nth: number): boolean {
    if (current <= 2)
        return true;
    for (let i = 0; i < ludicNumbers.length; i++) {
        if (ludicNumbers[i] === 2 || ludicNumbers[i] > current)
            break;
        if ((current / ludicNumbers[i]) % nth === 0)
            return false;
    }
    return true;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get all lucid numbers smaller than or equal to a given integer.