const students = [
  [1, "Anu", "BCA", 85, "Kochi"],
  [2, "Basil", "BCom", 78, "Kollam"],
  [3, "Chitra", "BCA", 92, "Kochi"],
  [4, "Dinesh", "BSc", 67, "Trivandrum"],
  [5, "Eva", "BCom", 88, "Kottayam"],
  [6, "Farhan", "BSc", 59, "Kochi"],
  [7, "George", "BCA", 73, "Trivandrum"],
  [8, "Haritha", "BCom", 81, "Kollam"],
  [9, "Irfan", "BSc", 90, "Kochi"],
  [10, "Jiya", "BCA", 95, "Kottayam"],
];

//Print students who scored above 80
//Print all students in BCA course
//Print all students from Kochi
//Create a new array with only names and marks
//Print total marks of all students
//Print average mark of students
// Sort students by marks in descending order
// //Find the highest scoring student
 //Print students who scored less than 70

 //Print name of students who scored above 80
 students.forEach(student => {
   if (student[3] > 80) {
     console.log(student[1]);
   }
 });

 console.log('------------------');

 //Print name of students in BCA course

 students.forEach(student => {
   if (student[2] === "BCA") {
     console.log(student[1]);
   }
 });

  console.log('------------------');


 //Print all students from Kochi

 students.forEach(student => {
   if (student[4] === "Kochi") {
     console.log(student[1]);
   }
 });

 console.log('------------------');

 //Create a new array with only names and marks
const namesAndMarks = students.map(student => {
  return [student[1], student[3]];
});

console.log(namesAndMarks);

console.log('------------------');

//Print total marks of all students


const totalMarks = students.reduce((sum, student) => sum + student[3], 0);
console.log("Total Marks:", totalMarks);

//Print average mark of students

console.log('------------------');

const averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);

// Sort students by marks in descending order


console.log('------------------');

const sortedStudents = students.slice().sort((a, b) => b[3] - a[3]);
console.log("Students sorted by marks (descending):");
sortedStudents.forEach(student => {
  console.log(student);
});

//Find the highest scoring student

console.log('------------------');


const highestScoringStudent = sortedStudents[0];
console.log("Highest Scoring Student:", highestScoringStudent);

//Print students who scored less than 70


console.log('------------------');


console.log("Students who scored less than 70:");
students.forEach(student => {
  if (student[3] < 70) {
    console.log(student[1]);
  }
});