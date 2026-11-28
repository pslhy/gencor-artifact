function bell_number(n: number): number {
    let bell = new Array(n+1);
    for (let i=0; i<=n; i++){
        bell[i] = new Array(i+1);
    }

    bell[0] = [1];
    bell[1] = [1, 1];
    
    for(let i=2; i<=n; i++){
        bell[i].push(bell[i-1].slice(0,1));
        for(let j=1; j<i; j++){
            bell[i].push(bell[i-1].slice(0,j) + bell[i-1]
                        .slice(0,j+1).slice(1,i+1)
                            .toString());
        }
        bell[i].push(1);
    }
    return bell[n-1].length;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of ways to partition a set of Bell numbers.