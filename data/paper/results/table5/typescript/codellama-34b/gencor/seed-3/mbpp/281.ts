
function all_unique(test_list: number[]): boolean {
  if(test_list.length == 0){
     return true;
  }
  else {
     for(let i = 0; i < test_list.length -1; i++){
        if(test_list.includes(test_list[i])){
           return false;
        }
     }
  }
  return true;
}
//Tests an array against the function
console.log(all_unique([1,2,3])); // Prints true
console.log(all_unique([1,2,1])); // Prints false

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check if the elements of a given array are unique or not.
