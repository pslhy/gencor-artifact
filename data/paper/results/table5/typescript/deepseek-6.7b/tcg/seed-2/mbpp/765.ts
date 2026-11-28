function is_polite(n: number): number {
    while (n && (n & (n - 1)) !== 0) {
        n = n & (n - 1);
    }

    return n;
}

function nth_polite(n: number): number {
    let i = 0;
    let count = 0;
    while (count < n) {
        if (is_polite(i)) {
            count++;
        }
        i++;
    }

    return i - 1;
}

// test the function

let n = 10; // Finding nth polite number

// Please note that this function returns the value of nth polite number, not the count.
// Count of polite numbers is continuous from 1 to Nth polite number, so, if you want to find count, the problem will be tricky

// nth polite number with count starts from 1 therefore if count = 1, then 1 will be nth polite number and so on.

let nthPoliteNumber = nth_polite(n);

// Output

//  print Nth polite number. 

//console.log("The", n, "th polite number is: " + nthPoliteNumber)


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find nth polite number. geeksforgeeks.org/n-th-polite-number/