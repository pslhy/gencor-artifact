
function mean_absolute_deviation(numbers: number[]): number {
  const mean = numbers.reduce((accuCurSumOrInitialValueSoFar: number, currNum: number, currIndex: number, array: number[]): number => 
    (accuCurSumOrInitialValueSoFar += currNum) / array.length, 0);
  const absDeviations = numbers.map((num: number): number => Math.abs(num - mean));
  const mad = absDeviations.reduce((accuCurSumOrInitialValueSoFar: number, currNum: number): number => 
    (accuCurSumOrInitialValueSoFar += currNum) / absDeviations.length, 0);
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
