function lateralsurface_cube(l: number): number {
    if(l <= 0){
         throw new Error("Side length cannot be zero or negative.");
    }

    return 4 * Math.pow(l, 2);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the lateral surface area of a cube given its side length.