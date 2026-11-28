function tri(n: number): number[] {
  if(n < 1){
      return [1];
  }
  let a: number = 1;
  let b: number = 3;
  let c: number = 2;
  
  for(let i = 3; i < n + 1; i++){
      let temp = c;
      c = a + b + c;
      a = b;
      b = temp;
  }
  
  return [a, b, c];
}

let result = tri(3);

for(let i of result){
    let i2: number = i * 2;
    let i3: number = i2 + i;
    let i4: number = i3 * i3;
    let i5: number = i4 + i2 + i;
    let i6: number = i5 * i4;
    let i7: number = i6 + i5 + i4;
    let i8: number = i7 * i6;
    let i9: number = i8 + i7;
    let i10: number = i9 * 2;
    let i11: number = i10 + i9 * 2;
    let i12: number = i11 + i10;
    let i13: number = i12 + i11;
    let i14: number = i13 + i12 + 1;
    
    if (i14 / 2 === i) {
        const result2: number[] = [i, i2, i3, i4, i5, i6, i7, i8, i9, i10, i11, i12, i13, i14];
        break;
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Everyone knows Fibonacci sequence, it was studied deeply by mathematicians in
//     the last couple centuries. However, what people don't know is Tribonacci sequence.
//     Tribonacci sequence is defined by the recurrence:
//     tri(1) = 3
//     tri(n) = 1 + n / 2, if n is even.
//     tri(n) =  tri(n - 1) + tri(n - 2) + tri(n + 1), if n is odd.
//     For example:
//     tri(2) = 1 + (2 / 2) = 2
//     tri(4) = 3
//     tri(3) = tri(2) + tri(1) + tri(4)
//     = 2 + 3 + 3 = 8
//     You are given a non-negative integer number n, you have to a return an array of the
//     first n + 1 numbers of the Tribonacci sequence.
//     Examples:
//     >>> tri(3)
//     [1, 3, 2, 8]