function bell_number(n: number): number {
    let b: number[][] = [];
    b[0] = [1];
    for(let i = 1; i <= n; i++) {
        b[i] = new Array(i + 1).fill(0);
        b[i][0] = b[i - 1][i - 1];
        for(let j = 1; j < i; j++) {
            b[i][j] = b[i - 1][j - 1] + b[i][j - 1];
        }
        b[i][i] = b[i][i - 1];
    }
    return b[n][0];
}

function bell_partition(n: number): number[] {
    let Bell = new Array(n + 1);
    Bell[0] = Bell.length - 1;
    for(let i = 1; i <= n; i++) {
        Bell[i] = bell_number(i);
    }
    return Bell;
}

// Driver code
let n = 5;
let result = bell_partition(n);
for(let i = 0; i <= n; i++) {
    let Bell = new Array(result[i]).fill(0);
    if(i + 1 > result[i]) {
        Bell[i + 1] = 1;
        Bell[i] = Bell[i + 1] + Bell[i];
    }
    for(let j = 2; j <= i + 1; j++) {
        Bell[j] = Bell[j - 1] + Bell[j];
    }
    let count = 0;
    while(i > count * (count + 1) / 2) {
        count++;
    }
    count = count * (count + 1) / 2 - i;
    for(let k = 0; k < count; k++) {
        Bell[k] = Bell[k + 1];
    }
    Bell.length = i + 1;
    for(let l = 0; l < i + 1; l++) {
        if(l < Bell.length) {
            let partition: number[] = [];
            partition.push(...Bell.slice(0, l + 1));
            partition.sort((a, b) => a - b);
            let way = 0;
            do {
                way++;
            } while(JSON.stringify(partition) != JSON.stringify(Bell.slice(0, l + 1)));
            result[i] -= way;
        }
    }
}

// Print number of ways
for(let i = 0; i <= n; i++) {
    if(i !== 0) {
        result[i] = result[0];
    }
    let Bell = new Array(result[i]).fill(0);
    for(let j = 0; j < i; j++) {
        Bell[j] = Bell[j + 1] + 1;
    }


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of ways to partition a set of Bell numbers.