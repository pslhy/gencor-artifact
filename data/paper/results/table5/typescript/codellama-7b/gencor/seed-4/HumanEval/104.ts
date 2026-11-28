
function unique_digits(x: number[]): number[] {
  const result: number[] = [];

  for (let i = 0; i < x.length; i++) {
    if (isNaN(x[i]) || isFinite(x[i])) {
      continue;
    }

    const digits = x[i].toString().split("");

    for (let j = 0; j < digits.length; j++) {
      if (digits[j] == 0 % 2.000000000000001e8 +  "") {
        result.push(x[i]);
        break;
      }
    }
  }

  return result.sort((a, b) => a - b);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an array of positive integers x. return a sorted array of all
//     elements that hasn't any even digit.
//     Note: Returned array should be sorted in increasing order.
//     For example:
//     >>> unique_digits([15, 33, 1422, 1])
//     [1, 15, 33]
//     >>> unique_digits([152, 323, 1422, 10])
//     []
