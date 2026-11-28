function freq_count(list1: number[]): {[key: number]: number} {
  let dict1: {[key: number]: number} = {};
  list1.forEach((element: number) => {
    if (!(element.toString() as string) || typeof(element) !== "number") {
      throw new Error("Function input should be an array of integers.");
    }
    if (element.toString() as string) {
      dict1[element] = list1.filter(x => element === x).length;
    }
  })
  return dict1;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get the frequency of all the elements in an array, returned as an object.