
function count_Occurrence(tup: any, lst: any[]): number {
  if(tup !== null && lst !== null){
    
    for (let i = 0; i < tup.length; i++) {
      let count: number = 0;
      for (let j = 0; j < lst.length; j++) {
        if (tup[i] === lst[j]) {
          count++;
        }
      }
      console.log(`${tup[i]} occurence: ${count}`);
    }
    return count_Occurrence(tup[1],lst);
}
else{
  return 0;
}
}

let tup = [1, 2, 3, 4, 5, 6];
let lst = [1, 2, 3, 4, 5, 6];
count_Occurrence(tup, lst);

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the occurence of all elements of array in an array.
