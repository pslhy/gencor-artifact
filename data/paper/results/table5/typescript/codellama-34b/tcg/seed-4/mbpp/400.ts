function extract_freq(test_list: [number, number][]): number {
   const freq: {[key: string]: number} = {};
   test_list.forEach((item) => {
       const val: string = item[0].toString();
       freq[val] = (freq[val] || 0) + 1;
   });
   return freq.valueOf()
   .
   toString()
   .
   replace(/(\d+).*?(\d+)/g, '$1,$2')
   .
   split(',')
   .map((item) => item.trim())
   .join(' ').trim


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.