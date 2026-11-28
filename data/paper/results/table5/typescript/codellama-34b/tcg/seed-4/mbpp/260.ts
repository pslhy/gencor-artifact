function newman_prime(n: number): number {
   if (n <= 1) {
       return 2;
   }
   let prime = 3;
   let count = 1;
   while (count < n) {
       prime += 2;
       if (isFinite(prime)) {
           count++;
       }
   }
   return prime;
}

function isFiniteprime(p: number): boolean {
   let i = 1;
   while (i * i <= p && p % i != 0) {
       i++;
   }
   return i * i > p;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.