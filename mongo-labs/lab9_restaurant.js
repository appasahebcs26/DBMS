
// LAB PROGRAM 9: NoSQL Restaurant Database

// Select database
use("RestaurantDB");

// Select collection
db.restaurants;

// 1. Display all documents
db.restaurants.find();

// 2. Display restaurants in descending order of name
db.restaurants.find().sort({ name: -1 });

// 3. Find restaurants whose score is not more than 10
db.restaurants.find(
    { "grades.score": { $lte: 10 } },
    {
        restaurant_id: 1,
        name: 1,
        town: 1,
        cuisine: 1,
        _id: 0
    }
);

// 4. Find average score for each restaurant
db.restaurants.aggregate([
    { $unwind: "$grades" },
    {
        $group: {
            _id: {
                restaurant_id: "$restaurant_id",
                name: "$name"
            },
            averageScore: { $avg: "$grades.score" }
        }
    }
]);

// 5. Find restaurants whose zipcode starts with '10'
db.restaurants.find(
    { "address.zipcode": /^10/ },
    {
        name: 1,
        address: 1,
        _id: 0
    }
);
