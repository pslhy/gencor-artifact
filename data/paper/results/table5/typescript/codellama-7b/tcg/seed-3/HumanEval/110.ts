function exchange(lst1: number[], lst2: number[]): string {
  if (lst1.length === 0 || lst2.length === 0) {
    return "NO";
  }

  const isEven = (x: number) 
    : boolean => (x % 2) === 0;

  const isEvenLst1 = lst1.every(isEven);
  const isEvenLst2 = lst2.every(isEven);

  if (isEvenLst1 && isEvenLst2) {
    return "YES";
  }

  const union = new Set([...lst1, ...lst2]);
  const difference1 = lst1.filter((x: number) 
    => !union.has(x * 2));
  const difference2 = lst2.filter((x: number) 
    => union.has(x * 2));

  if (difference1.length === 0 || difference2.length === 0) {
    return "NO";
  }

  return "YES";
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this problem, you will implement a function that takes two arrays of numbers,
//     and determines whether it is possible to perform an exchange of elements
//     between them to make lst1 an array of only even numbers.
//     There is no limit on the number of exchanged elements between lst1 and lst2.
//     If it is possible to exchange elements between the lst1 and lst2 to make
//     all the elements of lst1 to be even, return "YES".
//     Otherwise, return "NO".
//     For example:
//     >>> exchange([1, 2, 3, 4], [1, 2, 3, 4])
//     "YES"
//     >>> exchange([1, 2, 3, 4], [1, 5, 3, 4])
//     "NO"
//     It is assumed that the input arrays will be non-empty.