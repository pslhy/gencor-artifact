function second_smallest(numbers: (number | number)[]): number | undefined {
   if (numbers.length < 2) {
       return undefined;
   }
   let smallest = numbers[0];
   let second_smallest_temp = numbers[1];
   for (let i = 1; i < numbers.length; i++) {
       if (numbers[i] < smallest) {
           second_smallest_temp = smallest;
           smallest = numbers[i];
       } else if (numbers[i] < second_smallest_temp) {
           second_smallest_temp = numbers[i];
       }
   }
   return second_smallest_temp;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the second smallest number in an array.