function rescale_to_unit(numbers: number[]): number[] {
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    return numbers.map(n => (n - min) / (max - min));
}

const arr = [1.0, 2.0, 3.0, 4.0, 5.0];
const rescaledArr = rescale_to_unit(arr);

// Check the result
rescaledArr.forEach((n, i) => {
    if (i === 0) {
        if (n !== 0) throw new Error('Failed test');
    } else if (i === rescaledArr.length - 1) {
        if (n !== 1) throw new Error('Failed test');
    } else {
        if (n < 0 || n > 1) throw new Error('Failed test');
    }
});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given array of numbers (of at least two elements), apply a linear transform to that array,
//     such that the smallest number will become 0 and the largest will become 1
//     >>> rescale_to_unit([1.0, 2.0, 3.0, 4.0, 5.0])
//     [0.0, 0.25, 0.5, 0.75, 1.0]