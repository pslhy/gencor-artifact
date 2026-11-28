function search(arr: number[]): number {
  if(arr.length === 1)
  {
    return arr[0];
  }
  if(arr.length === 2)
  {
    return arr[1];
  }
  
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);
  
  const leftUnique = search(left);
  const rightUnique = search(right);
  
  if(leftUnique === rightUnique)
  {
    return search([leftUnique, rightUnique]);
  }
  else
  {
    return leftUnique;
  }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the element that appears only once in a sorted array.