
function car_race_collision(n: number): number {
    let left_cars = new Array(n);
    let right_cars = new Array(n);

    for (let i = 0; i < n; i++) {
        left_cars[i] = {
            i: i,
            'left to right': true,
            'right to left': false
        };
        right_cars[i] = {
            i: i,
            'left to right': false,
            'right to left': true
        };
    }

    let collisions = 0;
    while (true) {
        for (let i = 0; i < n; i++) {
            let left_car = left_cars[i];
            let right_car = right_cars[i];

            if (left_car['left to right'] && !right_car['right to left']) {
                left_car['left to right'] = false;
                right_car['right to left'] = true;

                collisions++;
            }
        }

        for (let i = 0; i < n; i++) {
            let left_car = left_cars[i];
            let right_car = right_cars[i];

            if (left_car['left to right'] || right_car['right to left']) {
                left_car['left to right'] = false;
                right_car['right to left'] = false;
            }
        }
    }

    return collisions;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Imagine a road that's a perfectly straight infinitely long line.
//     n cars are driving left to right;  simultaneously, a different set of n cars
//     are driving right to left.   The two sets of cars start out being very far from
//     each other.  All cars move in the same speed.  Two cars are said to collide
//     when a car that's moving left to right hits a car that's moving right to left.
//     However, the cars are infinitely sturdy and strong; as a result, they continue moving
//     in their trajectory as if they did not collide.
//     This function outputs the number of such collisions.
