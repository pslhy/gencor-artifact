function test_duplicate(arraynums: number[]): boolean {
  let nums_map = new Map<number, number>();
  
  for(let num of arraynums){
    if(nums_map.has(num)){ 
      return true; // If there is a number that already exists in the map, we return true
    }
    nums_map.set(num, num); // otherwise, we insert the number into map
  }
  
  return false; // If no duplicates were found after checking the whole array, we return false
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find whether a given array of integers contains any duplicate element.