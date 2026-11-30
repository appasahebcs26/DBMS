
// LAB PROGRAM 10: NoSQL Customer Database

// Select database
use("BankDB");

// 1. Create Customers collection
db.createCollection("Customers");

// 2. Insert records
db.Customers.insertMany([
    { Cust_id: 101, Acc_Bal: 1500, Acc_Type: "Z" },
    { Cust_id: 102, Acc_Bal: 900, Acc_Type: "A" },
    { Cust_id: 103, Acc_Bal: 2000, Acc_Type: "Z" },
    { Cust_id: 104, Acc_Bal: 800, Acc_Type: "Z" },
    { Cust_id: 105, Acc_Bal: 2500, Acc_Type: "A" },
    { Cust_id: 101, Acc_Bal: 700, Acc_Type: "Z" },
    { Cust_id: 103, Acc_Bal: 1200, Acc_Type: "Z" }
]);

// 3. Account type Z and total balance greater than 1200 per customer
db.Customers.aggregate([
    { $match: { Acc_Type: "Z" } },
    {
        $group: {
            _id: "$Cust_id",
            totalBalance: { $sum: "$Acc_Bal" }
        }
    },
    { $match: { totalBalance: { $gt: 1200 } } }
]);

// 4. Minimum and maximum balance per customer
db.Customers.aggregate([
    {
        $group: {
            _id: "$Cust_id",
            minimumBalance: { $min: "$Acc_Bal" },
            maximumBalance: { $max: "$Acc_Bal" }
        }
    }
]);

// 5. Export collection using MongoDB Compass
// 6. Drop collection after export
// db.Customers.drop();

// 7. Import CSV using MongoDB Compass
