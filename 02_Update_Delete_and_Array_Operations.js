use CompanyDB

// SQL: UPDATE employee SET age=22 WHERE Id=101;
db.employee.updateOne({Id:101}, {$set:{age:22}})  // Update first matching document
/*
db.employee.updateOne(
    {Id: 101},
    {$set: {age: 22, salary: 2500}}
)
*/

db.employee.updateMany({}, {$set:{salary:2000}})  // Update all matching documents
/*
db.employee.updateMany(
    {},
    {$set: {salary: 3000}}
)
*/

db.employee.updateOne(
    {Name:"Raj"},
    {$set:{idcard:{haspan:true, hasadhar:true}}}
)  // Update nested document

db.employee.updateOne(
    {Name:"Raj"},
    {$set:{"idcard.haspan":false}}
)  // Update a nested field

// SQL: UPDATE employee SET age=22 WHERE Id=101;
// $set updates the specified field without replacing the entire document

// Array operations

// Set an array for all employees
db.employee.updateMany(
    {},
    {$set: {hobbies: ["dancing", "reading"]}}
)

// Replace Raj's existing array
db.employee.updateOne(
    {Name: "Raj"},
    {$set: {hobbies: ["playinggames", "singing"]}}
)

// Add one element to an array
db.employee.updateOne(
    {Name: "Raj"},
    {$push: {hobbies: "cricket"}}
)

// Add multiple elements using $each
db.employee.updateOne(
    {Name: "Raj"},
    {$push: {hobbies: {$each: ["football", "chess"]}}}
)
// Verify updates
db.employee.find({Name: "Raj"})
db.employee.find()

// Delete operations

// SQL: DELETE FROM employee WHERE Id=101;
db.employee.deleteOne({Id: 108})  // Delete one matching document

// SQL: DELETE FROM employee;
db.employee.deleteMany({})  // Delete all documents

// Delete all documents matching a condition
db.employee.deleteMany({status: "inactive"})

// Verify remaining employees
db.employee.find()

/*
Important points
    - $set – Adds or modifies specified fields.
    - $push – Adds an element to an array.
    - $each – Adds multiple elements using $push.
    - updateOne() – Updates only the first matching document.
    - updateMany() – Updates all matching documents.
    - deleteOne() – Deletes the first matching document.
    - deleteMany() – Deletes all matching documents.
*/