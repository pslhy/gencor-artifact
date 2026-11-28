function fruit_distribution(s: string, n: number): number {
    let arr = s.split(' ');
    let apples = parseInt(arr[2]);
    let oranges = parseInt(arr[6]);

    return n - apples - oranges;
}

// Test cases

// Should print 8
let s1 = "5 apples and 6 oranges";
let n1 = 19;
let result1 = fruit_distribution(s1, n1);

// Should print 2
let s2 = "0 apples and 1 oranges";
let n2 = 3;
let result2 = fruit_distribution(s2, n2);

// Should print 95
let s3 = "2 apples and 3 oranges";
let n3 = 100;
let result3 = fruit_distribution(s3, n3);

// Should print 19
let s4 = "100 apples and 1 oranges";
let n4 = 120;
let result4 = fruit_distribution(s4, n4);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this task, you will be given a string that represents a number of apples and oranges
//     that are distributed in a basket of fruit this basket contains
//     apples, oranges, and mango fruits. Given the string that represents the total number of
//     the oranges and apples and an integer that represent the total number of the fruits
//     in the basket return the number of the mango fruits in the basket.
//     for examble:
//     >>> fruit_distribution("5 apples and 6 oranges", 19)
//     8
//     >>> fruit_distribution("0 apples and 1 oranges", 3)
//     2
//     >>> fruit_distribution("2 apples and 3 oranges", 100)
//     95
//     >>> fruit_distribution("100 apples and 1 oranges", 120)
//     19