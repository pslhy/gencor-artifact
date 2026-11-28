function move_num(test_str: string): string {
   let arr: string[] = test_str.split('');
   let arr_len: number = arr.length;
   let res: string = '';
   for(let i: number = 0; i < arr_len; i++) {
       if(arr[i].trim().length == 0) {
           res += arr[i];
       }
   }
   return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to move all the numbers to the end of the given string.