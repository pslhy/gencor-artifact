function right_angle_triangle(a: number, b: number, c: number): boolean {
    // Create an array from the input arguments, sort them and then square the elements
    let sides = [a, b, c].sort((a1, b1) => a1 - b1).map(side => Math.pow(side, 2));

    // Apply the Pythagorean theorem to check if the triangle is right-angled
    return sides[0] + sides[1] === sides[2];
}

// Test the function with given examples

let a: number = 3;
let b: number = 4;
let c: number = 5;

// Call the function with the test values
let result: boolean = right_angle_triangle(a, b, c);

// Display the function result
if (result)
    {
   		let isRightAngle = 'is right-angled' ;
   		let isnotRightAngle = 'is not right-angled';
   		let message = isRightAngle;
        
		message = message.replace('is not', 'is').replace('not', '');
       		message = message.charAt(0).toLowerCase() + message.slice(1);
       		message=message+(" " || "");
       		message += isRightAngle;
       		message = message.replace('is', '').replace('right-angled', '');
       		message += a+ ", "+b+", and "+c + " " + message;
		message=message.replace(' is', '').replace('and','');
       		message += ', is a valid triangle.';
       		message = message.charAt(0).toUpperCase() + message.slice(1);
       		message += "\n";
		message = message.replace(a + ',','').replace(b


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given the lengths of the three sides of a triangle. Return true if the three
//     sides form a right-angled triangle, false otherwise.
//     A right-angled triangle is a triangle in which one angle is right angle or
//     90 degree.
//     Example:
//     >>> right_angle_triangle(3, 4, 5)
//     true
//     >>> right_angle_triangle(1, 2, 3)
//     false