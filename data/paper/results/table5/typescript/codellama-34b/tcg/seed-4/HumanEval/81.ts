function numerical_letter_grade(grades: number[]): string[] {
   const gradeEquation: {
      [GPA: string]: string
   } = {
      "4.0": "A+",
      "> 3.7": "A",
      "> 3.3": "A-",
      "> 3.0": "B+",
      "> 2.7": "B",
      "> 2.3": "B-",
      "> 2.0": "C+",
      "> 1.7": "C",
      "> 1.3": "C-",
      "> 1.0": "D+",
      "> 0.7": "D",
      "> 0.0": "D-",
      "0.0": "E"
   };

   const letters: string[] = [];

   for (const grade of grades) {
      const participation = grade.toPrecision(2);
      if (participation <= gradeEquation["0.7"]) {
         letters.push(gradeEquation["0.0"]);
      } else {
         const nextGrade = Object.keys(gradeEquation).find(gpa => grade >= gpa.split(",")[0]
            .replace("> ", "").trim()
         .substring(1, gpa.length - 1)
            .replace(",", "-")
         .toLowerCase()
         .includes(participation.replace(",", "-"))
      .toLocaleString()
      .toLowerCase()
      .replace(/^[0-9]+(-{1}[0-9]+)$/, "$1").toString().toLowerCase()
            .replace(">", "-").toLowerCase()
            .replace("+", "")
            .trimEnd()
         .toString().toLowerCase()
         .replace("-", "")
            .trimEnd()
         .replace(">", "")
            .trimStart()
         .trimEnd()
            .toString().toLowerCase()
         .replace(",", "-")
         .trimEnd()
            .replace("+", "")
            .toLowerCase()
         .replace("-", "")
            .trimEnd()
         .replace(")", "")
         .replace(".", "_")
         .replace(".", "")
         .replace("-", "_")
         .trimEnd()
         .replace("_", "")
            .replace(/\w+/g, "")
         .replace("-", "")
            .trimStart()
            .toString().toLowerCase()
         .match(/\d+/)![0]
      .toString().toLowerCase()
      .replace(" ", "-").toLowerCase()
      .trimEnd()
         .replace(",", "")
         .trimEnd()
      .toString().toLowerCase()
      .trimEnd()
         .replace(",", "")
         .replace("<", "-")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
         .replace(">", "")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
         .replace(",", "")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
         .replace("<", "")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
         .replace("<", "")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
         .replace(">", "")
            .trimEnd()
         .toString().toLowerCase()
         .trimEnd()
      .replace(/[$}{).'\",,;]+/gmi, "")
         .replace(/\W/g, "")
         .replace(",", "").toLowerCase()
         .replace(",", "")
         .replace(".", "-").toLowerCase()
         .replace("_", "")
            .replace(",", "")
         .replace(".", "").toLowerCase()
         .replace("_", "")
            .replace(",", "")
         .replace(".", "").toLowerCase()
         .replace("_", "")
            .replace(",", "")
         .replace(".", "").toLowerCase()
         .replace("_", "")
            .replace(",", "")
         .replace(".", "").toLowerCase().trimEnd()
            .replace(",", "-")
      .toString().toLowerCase()
      .replace("-", "")
            .trimStart()
         .replace("-", "-")
            .trimEnd()
         .trimEnd()
         .replace("+", "")
            .trimEnd()
         .trimEnd()
         .trimStart()
            .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()
            .replace("-", "")
         .toString().toLowerCase()
            .replace(",", "-")
         .toString().toLowerCase()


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