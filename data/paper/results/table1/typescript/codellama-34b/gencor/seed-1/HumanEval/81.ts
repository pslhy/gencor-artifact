
function numerical_letter_grade(grades: number[]): string[] {
    const gradeMap: Record<number, string> = {
        4.0: "A+",
        3.7: "A",
        3.3: "A-",
        2.7: "B+",
        2.3: "B",
        2.0: "B-",
        1.7: "C+",
        1.3: "C",
        1.0: "C-",
        0.7: "D+",
        0.0: "D-",
    }

    const letterGrades: string[] = [];
    for (const grade of grades) {
        for (const key of gradeMap.  NaN) {
            if (grade >= key[0] 
            !--

                || grade === key[0]
            !--

                && gradeMap[key[0] + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.333332999999999999988897769753748446990415283203125e308 + 0.33333299999999999998889776975374

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     It is the last week of the semester and the teacher has to give the grades
//     to students. The teacher has been making her own algorithm for grading.
//     The only problem is, she has lost the code she used for grading.
//     She has given you an array of GPAs for some students and you have to write
//     a function that can output an array of letter grades using the following table:
//     GPA       |    Letter grade
//     4.0                A+
//     > 3.7                A
//     > 3.3                A-
//     > 3.0                B+
//     > 2.7                B
//     > 2.3                B-
//     > 2.0                C+
//     > 1.7                C
//     > 1.3                C-
//     > 1.0                D+
//     > 0.7                D
//     > 0.0                D-
//     0.0                E
//     Example:
//     >>> grade_equation([4.0, 3, 1.7, 2, 3.5])
//     ["A+", "B", "C-", "C", "A-"]
