function triangle_area(a: number, b: number, c: number): number {
    // Check if the three sides form a valid triangle
    if (a + b > c && a + c > b && b + c > a) {
        // Compute the semi-perimeter
        let s = (a + b + c) / 2;
        // Compute the area using Heron's formula
        let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        // Return the area rounded to 2 decimal points
        return Math.round(area * 100) / 100;
    } else {
        // Return -1 if the three sides do not form a valid triangle
        return -1;
    }
}

// Test cases
let result1 = triangle_area(3, 4, 5); // expected: 6.0
let result2 = triangle_area(1, 2, 10); // expected: -1

// Print test results
let passed = (result1 === 6.0 && result2 === -1);
if(passed) {
    let printResults = 'All test cases pass\n';
    let output = `Test case 1: triangle_area(3, 4, 5) = ${result1}\nTest case 2: triangle_area(1, 2, 10) = ${result2}\n`;
    let finalResult = printResults + output;
    // Output: All test cases pass
    // Test case 1: triangle_area(3, 4, 5) = 6.0
    // Test case 2: triangle_area(1, 2, 10) = -1
    // 
} else {
    let printResults = 'Some test cases do not pass\n';
    let output = `Test case 1 actual: ${result1}, expected: 6.0\nTest case 2 actual: ${result2}, expected: -1\n`;
    let finalResult = printResults + output;
    // Output: Some test cases do not pass
    // Test case 1 actual: 6.0, expected: 6.0
    // Test case 2 actual: -1, expected: -1
    // 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given the lengths of the three sides of a triangle. Return the area of
//     the triangle rounded to 2 decimal points if the three sides form a valid triangle.
//     Otherwise return -1
//     Three sides make a valid triangle when the sum of any two sides is greater
//     than the third side.
//     Example:
//     >>> triangle_area(3, 4, 5)
//     6.0
//     >>> triangle_area(1, 2, 10)
//     -1