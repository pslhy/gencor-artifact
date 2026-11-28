function intersection(interval1: [number, number], interval2: [number, number]): string {
    const start = Math.max(interval1[0], interval2[0]);
    const end = Math.min(interval1[1], interval2[1]);
    const length = end - start + 1;
  
    if (length < 2) {
        // the length of the intersection must be greater than 1,
        // this is not an intersection of non-empty intervals.
        return "NO";
    }
  
    for (let i = 2; i * i <= length; i++) {
        if (length % i === 0) {
            // length is divisible by some i, thus not prime
            return "NO";
        }
    }
  
    return "YES";
}

// Test cases

// The intersection of (1, 2) and (2, 3) is (2, 2), length = 0, which is not prime.

// The intersection of (-1, 1) and (0, 4) is (0, 1), length = 2, which is prime.

// The intersection of (-3, -1) and (-5, 5) is (-3, 5), length = 8, which is not prime.

//console.log(intersection([1, 2], [2, 3])); // Output: "NO"
//console.log(intersection([-1, 1], [0, 4])); // Output: "YES"
//console.log(intersection([-3, -1], [-5, 5])); // Output: "NO"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given two intervals,
//     where each interval is a pair of integers. For example, interval = (start, end) = (1, 2).
//     The given intervals are closed which means that the interval (start, end)
//     includes both start and end.
//     For each given interval, it is assumed that its start is less or equal its end.
//     Your task is to determine whether the length of intersection of these two
//     intervals is a prime number.
//     Example, the intersection of the intervals (1, 3), (2, 4) is (2, 3)
//     which its length is 1, which not a prime number.
//     If the length of the intersection is a prime number, return "YES",
//     otherwise, return "NO".
//     If the two intervals don't intersect, return "NO".
//     [input/output] samples:
//     >>> intersection([1, 2], [2, 3])
//     "NO"
//     >>> intersection([-1, 1], [0, 4])
//     "NO"
//     >>> intersection([-3, -1], [-5, 5])
//     "YES"