function mean_absolute_deviation(numbers: number[]): number {
    // Calculate the mean (average) of the numbers
    let mean = numbers.reduce((sum: number, num: number) => sum + num, 0) / numbers.length;

    // Calculate the absolute deviations from the mean
    let absoluteDeviations = numbers.map((num: number) => Math.abs(num - mean));

    // Calculate the mean of these absolute deviations
    let mad = absoluteDeviations.reduce((sum: number, num: number) => sum + num, 0) / absoluteDeviations.length;

    return mad;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     For a given array of input numbers, calculate Mean Absolute Deviation
//     around the mean of this dataset.
//     Mean Absolute Deviation is the average absolute difference between each
//     element and a centerpoint (mean in this case):
//     MAD = average | x - x_mean |
//     >>> mean_absolute_deviation([1.0, 2.0, 3.0, 4.0])
//     1.0