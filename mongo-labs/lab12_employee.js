// LAB PROGRAM 12: Employee Database

use("Employee");

db.employees.insertMany([
  { EmpId: 101, Name: "Arun", Age: 25, Dept: "IT", Salary: 30000, "Email-Id": "arun@gmail.com" },
  { EmpId: 102, Name: "Ravi", Age: 26, Dept: "HR", Salary: 35000, "Email-Id": "ravi@gmail.com" },
  { EmpId: 103, Name: "Priya", Age: 24, Dept: "Finance", Salary: 32000, "Email-Id": "priya@gmail.com" },
  { EmpId: 104, Name: "Kiran", Age: 27, Dept: "IT", Salary: 40000, "Email-Id": "kiran@gmail.com" },
  { EmpId: 105, Name: "Anu", Age: 23, Dept: "HR", Salary: 28000, "Email-Id": "anu@gmail.com" },
  { EmpId: 106, Name: "Appasaheb", Age: 19, Dept: "IT", Salary: 25000, "Email-Id": "appasaheb@gmail.com" }
]);

// 1. Display all employees
db.employees.find();

// 2. Display Name and Dept, hide _id
db.employees.find({}, { Name: 1, Dept: 1, _id: 0 });

// 3. IT employees with Salary greater than 50000
db.employees.find({ Dept: "IT", Salary: { $gt: 50000 } });

// 4. Age 25-35 and Dept IT or HR, sorted by Salary descending
db.employees.find({
  Age: { $gte: 25, $lte: 35 },
  Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 });

// 5. Top 3 highest-paid employees
db.employees.find().sort({ Salary: -1 }).limit(3);

// 6. Update email for EmpId 10
db.employees.updateOne(
  { EmpId: 10 },
  { $set: { "Email-Id": "newemail@gmail.com" } }
);

// Increase IT salaries by 5000
db.employees.updateMany(
  { Dept: "IT" },
  { $inc: { Salary: 5000 } }
);

// 7. Replace Name ABC with FEM for EmpId 11
db.employees.updateOne(
  { EmpId: 11, Name: "ABC" },
  { $set: { Name: "FEM" } }
);

// Delete employees with Salary below 30000
db.employees.deleteMany({ Salary: { $lt: 30000 } });

// 8. Aggregate count, average and maximum salary by department
db.employees.aggregate([
  {
    $group: {
      _id: "$Dept",
      totalEmployees: { $sum: 1 },
      averageSalary: { $avg: "$Salary" },
      maximumSalary: { $max: "$Salary" }
    }
  },
  { $match: { averageSalary: { $gt: 50000 } } }
]);

// Export CSV using MongoDB Compass
// db.employees.drop();
// Import CSV using MongoDB Compass