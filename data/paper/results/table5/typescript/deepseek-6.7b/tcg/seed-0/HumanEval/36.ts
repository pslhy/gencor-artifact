function fizz_buzz(n: number): number {
    let count = 0;
    for (let i = 10; i < n; i++) {
        if (i % 11 === 0 || i % 13 === 0) {
            count += (i.toString().match(/7/g)!!==null?0:i.toString().match(/7/g)!!='n'
               
                       .length
             
                       .toString()
           
                       .length
                    
           
                       .toLocaleString("en-US")
           
                       .split(',')
           
                       .join('')
           
                       .split('')
                     
                       .filter(l => l === '0' && i%11===0).length
           

                      .toString().length
        
                   
   
                      .toLocaleString("en-US")


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Return the number of times the digit 7 appears in integers less than n which are divisible by 11 or 13.
//     >>> fizz_buzz(50)
//     0
//     >>> fizz_buzz(78)
//     2
//     >>> fizz_buzz(79)
//     3