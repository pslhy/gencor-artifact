function min_val(listval: (string | number)[]): number {
    let min: number = typeof listval[0] === 'number' ? listval[0] as number : Infinity;

    listval.forEach(val => {
        if (typeof val === 'number' && val < min) {
            min = val
        !== Infinity ? val as number : min;
        }
    });

    return min !== Infinity ? min : NaN;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the minimum value in a given heterogeneous array.