function fibfib(n: number): number {
  if (n === 0 || n === 1 || n === 2) {
    return 0;
  }

  const fibFibArray: number[] = new Array(n).fill(0);
  const moduloArray: number[] = new Array(n - 2).fill(1);
  const squareModuloArray: number[] = new Array(n - 2).fill(1);

  fibFibArray[0] = 0;
  fibFibArray[1] = 0;
  fibFibArray[2] = 1;

  for (let i = 3; i < n; i++) {
    squareModuloArray[i - 3] = Math.pow(moduloArray[i - 3], 2) % 1000000007;
    fibFibArray[i] = (moduloArray[i - 1] + moduloArray[i - 2] + squareModuloArray[i - 3]) % 1000000007;
  }

  return fibFibArray[n - 1];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     The FibFib number sequence is a sequence similar to the Fibbonacci sequnece that's defined as follows:
//     fibfib(0) == 0
//     fibfib(1) == 0
//     fibfib(2) == 1
//     fibfib(n) == fibfib(n-1) + fibfib(n-2) + fibfib(n-3).
//     Please write a function to efficiently compute the n-th element of the fibfib number sequence.
//     >>> fibfib(1)
//     0
//     >>> fibfib(5)
//     4
//     >>> fibfib(8)
//     24