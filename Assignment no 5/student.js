const students = [
  { id: 1, name: "Rahul Patil", email: "rahul@gmail.com", course: "MERN Stack", marks: 85, city: "Pune", isActive: true },
  { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Java", marks: 92, city: "Mumbai", isActive: true },
  { id: 3, name: "Amit Deshmukh", email: "amit@gmail.com", course: "Python", marks: 68, city: "Pune", isActive: false },
  { id: 4, name: "Sneha Joshi", email: "sneha@gmail.com", course: "MERN Stack", marks: 75, city: "Nashik", isActive: true },
  { id: 5, name: "Rohan Shinde", email: "rohan@gmail.com", course: "Java", marks: 55, city: "Mumbai", isActive: true },
  { id: 6, name: "Neha Pawar", email: "neha@gmail.com", course: "Python", marks: 88, city: "Pune", isActive: true }
];

console.log("All Students:", students);
students.forEach((e) => console.log(e)) 

const basicdetails =students.map((e) => ({
  name: e.name,
  email: e.email,
  course: e.course
}));
console.log("Basic Details:", basicdetails);
students.forEach((e) => console.log(e.name, e.email, e.course))

const mernStudents = students.filter((e) => e.course == "MERN Stack");
console.log("MERN Stack Students:", mernStudents);
mernStudents.forEach((e) => console.log(e.name, e.email, e.course))

const distintionstudent = students.filter((e) => e.marks > 75);
console.log("Marks greater than 75%:",distintionstudent);
distintionstudent.forEach((e) => console.log(e.name,e.marks))

const studentById = students.find((e) => e.id === 3);
console.log("Student with ID 3:", studentById);

const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log("Sorted by Marks (Descending):", sortedStudents);
sortedStudents.forEach((e) => console.log(e.name, e.marks));

const upperCaseNames = students.map((e) => e.name.toUpperCase());
console.log("Names in Uppercase:", upperCaseNames);
upperCaseNames.forEach((e) => console.log(e));