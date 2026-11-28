function bell_number(n: number): number {
    let bell: number[][] = new Array(n+1);
    for (let i=0; i<=n; i++){
        bell[i] = new Array(i+1);
        bell[i][i] = bell[i][0]== 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of ways to partition a set of Bell numbers.