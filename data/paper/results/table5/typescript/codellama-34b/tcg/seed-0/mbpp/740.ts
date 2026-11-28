function tuple_to_dict(test_tup: [number, number, number, number, number, number]): {[key: number]: number} {
   const tuple_dict: {[key: number]: number} = {};
   for (let i = 0; i < test_tup[1].toString().length; i++) {
       if (test_tup[1].toString().charAt(i) !== test_tup[0].toString().charAt(i)) {
           tuple_dict[[Number(test_tup[1].toString().charAt(i)) - 1, Number(test_tup[0].toString().charAt(i)) - 1].toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String(i).toString() + String


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert the given array to a key-value object using adjacent elements. https://www.geeksforgeeks.org/tsthon-convert-array-to-adjacent-pair-object/