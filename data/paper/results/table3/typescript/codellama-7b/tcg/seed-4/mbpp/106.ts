function add_lists(test_list: number[], test_tup: [number, number]): [number, number, number, number, number] {
  return test_list.concat([test_tup[0], test_tup[1]])
  .concat(test_list)
  .concat(test_tup[0]
  .toString() + test_tup[1].toString()
  .split('')
  .map(Number)
  .reverse()
  .map(Number(String)
  .toString()
  .replace(/,/g, '')
  .split('')
  .map(Number)
  .map((item, index) => {
   if (index === test_list.length - 1) {
    return +item * 100;
   }
   else {
    return +item * 10
   }
  }
  )

  .reduce((total: number, currentValue: number) => total + currentValue, 0)
  .toString()
  .split('')
  .reverse()
  .map(Number)
  .map((item, index) => {


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to append the given array to the given arrays.