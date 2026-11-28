function intersection_array(array_nums1: number[], array_nums2: number[]): number[] {
  if(array_nums1.length === 0 || array_nums2.length === 0) {
    return [];
  }
  
  let res: number[] = [];
  let map: {[key: string]: boolean;} = {};
  for (let num of array_nums1) {
    if(!map[num.toString()]) {
      res.push(num);
      map[num.toString()] = true;
    }
  }

  for (let num of array_nums2) {
    if(!map[num.toString()]) {
      res.push(num);
      map[num.toString()] = true;
    }
  }

  return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the intersection of two arrays.