
function odd_Equivalent(s: string, n: number): number {
    let binary = s.split('').map(Number);
    let length = binary.length;
    let flipped = 0;
    let flippedOdds = 0;

    function checkFlip(index: number) : void {
        let left = binary[(index - 1 + length) % length];
        let right = binary[(index + 1) % length];
        
        if (left !== right && binary[index] === 1) {
            flipped++;
            if (flipped % 2 === 1) {
                flippedOdds++;
            }
        }
    }
    
    for (let i = 0; i < length; i++) {
        checkFlip(i)
    }

    return flippedOdds * 2 + (n % 2);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the number of numbers with an odd value when rotating a binary string the given number of times.
