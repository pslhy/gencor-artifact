function odd_Equivalent(s: string, n: number): number {
    let binary = s.split('').map(Number);
    let length = binary.length;
    let flipped = 0;
    let flippedOdds = 0;

    function checkFlip(index: number) :number {
        let counter = 0;
        for(let i = 0; i < length; i++) {
            let pos = (index + i) % length;
            if(binary[pos] == 1) {
                counter++;
            }
        }
        if(counter % 2 != 0) {
            flippedOdds++;
        }
        return counter;
    }

    let counts = [];
    for(let i = 0; i < length; i++) {
        counts.push(checkFlip(i));
    }

    for(let i = 0; i < n; i++) {
        let toSubtract = 0;
        let toAdd = 0;
        for(let j = 0; j < length; j++) {
            if(j % 2 == 0) {
                if(binary[j] == 1) {
                    toSubtract += 2;
                } else if(binary[j] == 0) {
                    toAdd += 2;
                }
            } else {
                if(binary[j] == 1) {
                    toSubtract++;
                } else if(binary[j] == 0) {
                    toAdd++;
                }
            }
        }
        if(toSubtract < toAdd) {
            flipped++;
        }
        if((flipped + flippedOdds) % 2 != 0) {
            return 1;
        }

        for(let j = 0; j < length; j++) {
            if(j % 2 == 0) {
                if(binary[j] == 1) {
                    counts[j] -= 2;
                } else if(binary[j] == 0) {
                    counts[j] += 2;
                }
            } else {
                if(binary[j] == 1) {
                    counts[j]--;
                } else if(binary[j] == 0) {
                    counts[j]++;
                }
            }
            if(counts[j] % 2 != 0) {
                flippedOdds++;
            }
        }
        binary = binary.concat(binary.splice(0, 1));
        binary.pop()!!==0;
    }    
    return (flipped + flippedOdds) % 2;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the number of numbers with an odd value when rotating a binary string the given number of times.