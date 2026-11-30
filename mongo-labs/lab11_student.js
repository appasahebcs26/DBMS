// LAB PROGRAM 11: Student Database

use("Student");

db.students.insertMany([
  { Rollno: 10, Age: 23, ContactNo: "9876543210", "Email-Id": "old10@gmail.com" },
  { Rollno: 11, Age: 22, ContactNo: "9876543211", "Email-Id": "old11@gmail.com", Name: "ABC" },
  { Rollno: 12, Age: 21, ContactNo: "9876543212", "Email-Id": "student12@gmail.com" }
]);

// Update Email-Id for Rollno 10
db.students.updateOne(
  { Rollno: 10 },
  { $set: { "Email-Id": "new10@gmail.com" } }
);

// Replace Name ABC with FEM for Rollno 11
db.students.updateOne(
  { Rollno: 11, Name: "ABC" },
  { $set: { Name: "FEM" } }
);

// Export collection using MongoDB Compass
// db.students.drop();
// Import CSV using MongoDB Compass