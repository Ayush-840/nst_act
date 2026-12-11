// write your mongo shell query below
// Ensure you write your query in the order as per mentioned in the instruction
// if found multple queries in the output, only final query output will be considered as submitted result.

db.students.insertMany([
  {
    name: "Alice",
    age: 22,
    department: "Computer Science"
  },
  {
    name: "Bob",
    age: 20,
    department: "Mechanical Engineering"
  }
]);

db.students.find({ age: { $gt: 21 } });