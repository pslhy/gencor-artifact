function intersection_array(array_nums1: number[], array_nums2: number[]): number[] {  
    let result = array_nums1.filter((num) => array_nums2.includes(num));
    let unique_result = Array.from(new Set(result.sort((a, b) => a - b)) as any[]);
    return unique_result
 .

  forEach(element => {
    if (!unique_result.includes(element)) {
      unique_result.push(element);
    }
  })


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the intersection of two arrays.