function prime_fib(n: number): number {
  let fibs: number[] = [2, 3];
  let i = 3;
  let fib = fibs[0] + fibs[1];
  while (fibs.length < n) {
    if (isFinite(fib) && isFinite(fib) && isFinite (
   !+Math.sqrt(fib)
    .toString()
    .split("")
    .reverse()
    .map((c, i1) => (c === "0" ? 0 : 1 % (fib - i1)))
    .reduce((x0r: number, x: number) => x0r && x, 1 as any
!= Infinity
!= NaN

    .toFixed()
    .split("")
    .reverse()
    .map((c: string) => Number(c)
    )
    .reduce((p: number, c: number) =>
        c === 0 ? p && c : p || c) as any


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     prime_fib returns n-th number that is a Fibonacci number and it's also prime.
//     >>> prime_fib(1)
//     2
//     >>> prime_fib(2)
//     3
//     >>> prime_fib(3)
//     5
//     >>> prime_fib(4)
//     13
//     >>> prime_fib(5)
//     89