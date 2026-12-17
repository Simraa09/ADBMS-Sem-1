use CompanyDB

// Comparison operators

db.employee.find({salary: {$gt: 2500}})   // Greater than
db.employee.find({salary: {$gte: 2500}})  // Greater than or equal to
db.employee.find({salary: {$lt: 3000}})   // Less than
db.employee.find({salary: {$lte: 3000}})  // Less than or equal to
db.employee.find({salary: {$eq: 3000}})   // Equal to
db.employee.find({salary: {$ne: 3000}})   // Not equal to

// IN and NOT IN
db.employee.find({Name: {$in: ["Raj", "Shree"]}})   // Match either name
db.employee.find({Name: {$nin: ["Raj", "Shree"]}})  // Exclude both names

// Logical Operations
db.employee.find({
    $and: [
        {salary: {$gt: 2500}},
        {age: {$lt: 30}}
    ]
})  // Both conditions must be true

db.employee.find({
    $or: [
        {Name: "Raj"},
        {Name: "Shree"}
    ]
})  // At least one condition must be true

db.employee.find({
    $nor: [
        {Name: "Raj"},
        {Name: "Shree"}
    ]
})  // Neither condition should be true

// SQL: WHERE salary > 2000 AND age < 30
// SQL: WHERE Name = 'Raj' OR Name = 'Shree'

// $expr - Compare two fields in the same document
db.employee.find({
    $expr: {$gt: ["$salary", "$age"]}
})  // Salary greater than age

// $size - Match arrays with an exact number of elements
db.employee.find({hobbies: {$size: 2}})  // Arrays with exactly 2 elements
db.employee.find({hobbies: {$size: 5}})  // Arrays with exactly 5 elements

// View all remaining records
db.employee.find()