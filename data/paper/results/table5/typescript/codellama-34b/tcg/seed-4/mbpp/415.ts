function max_Product(arr: number[]): [number, number] {
   if (arr.length < 2) {
       throw new Error("Array should contain at least 2 elements");
   }
   let max_product = -1;
   let max_product_pair: [number, number] = [0, 1];
   for (let i = 0; i < arr.length - 1; i++) {
       for (let j = i + 1; j < arr.length; j++) {
           let product = arr[i] * arr[j];
           if (product > max_product) {
               max_product = product;
               max_product_pair = [arr[i], arr[j]];
           }
       }
   }
   return max_product_pair;
}

let arr = [1, 2, 3, 4];
let result = max_Product(arr);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find a pair with highest product from a given array of integers.