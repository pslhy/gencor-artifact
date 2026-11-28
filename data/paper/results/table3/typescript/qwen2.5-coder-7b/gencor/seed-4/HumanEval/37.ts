
function sort_even(l: number[]): number[] {
    let evenIndexedValues: number[] = l.filter((_, index) => index % 2 === 0).sort((a, b) => a - b);
    return l.map((value, index) => index % 2 === 0 ? evenIndexedValues.shift() : value).concat(evenIndexedValues.filter(value => value === undefined).fill(0 as never, 0, evenIndexedValues.length - (l.length % 2)).slice(1)).slice(0, l.length - (l.length % 2 === 1 ? 1 : 0)) as number[];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     This function takes an array l and returns an array l' such that
//     l' is identical to l in the odd indicies, while its values at the even indicies are equal
//     to the values of the even indicies of l, but sorted.
//     >>> sort_even([1, 2, 3])
//     [1, 2, 3]
//     >>> sort_even([5, 6, 3, 4])
//     [3, 6, 5, 4]
