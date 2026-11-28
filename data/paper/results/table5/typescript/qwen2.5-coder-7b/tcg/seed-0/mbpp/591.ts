function swap_List(newList: number[]): number[] { 
  let size = newList.length; 
  
  if(size >= 1){
    let firstElement = newList[0]; 
    let lastElement = newList[size - 1]; 
  
    // interchanging first and last element 
    newList[0] = lastElement; 
    newList[size - 1] = firstElement; 
  }
  
  return newList; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to interchange the first and last elements in an array.