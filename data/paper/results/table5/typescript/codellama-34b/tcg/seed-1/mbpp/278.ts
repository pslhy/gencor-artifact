function count_first_elements(test_tup: (number | [number, number])[]): number {
    let count = 0
    for (const el of test_tup) {
        if (typeof el === 'number') {
            count++
        }
    }
    return count
}

const test_array = [1, 2, 3, 4, 5]
const test_tuples = [
    [1, 2],
    [3, 3],
    [5, 1],
    [6, 7],
    [8, 9],
]

for (const tuple of test_tuples) {
    const expected = count_first_elements(tuple)
    const actual = tuple.length / 2
    if (expected === actual) {
        continue
    }
    throw new Error(`For tuple ${tuple}, expected ${expected} but got ${actual}`)
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of elements that occurs before the array element in the given array.