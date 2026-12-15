show dbs                         // Show all databases

use company                      // Switch to or create database

db                               // Display current database

show collections                 // Show all collections

// SQL: CREATE TABLE employee (...)
db.createCollection("employee")  // Create collection

// Automatically creates collection if it doesn't exist
db.department.insertOne({Id:101, Name:"Simra"})

show collections

// SQL: INSERT INTO employee (Id, Name) VALUES (101, 'Raj');
db.employee.insertOne({Id:101, Name:"Raj"})  // Insert one document

// SQL: Multiple INSERT statements
db.employee.insertMany([
    {Id:101, Name:"Raj"},
    {Id:102, Name:"Shree"},
    {Id:103, Name:"Aditya"}
])                               // Insert multiple documents

// Insert nested document
db.employee.insertMany([
    {Id:105, Name:"Rohan", address:{city:"Pune", pin:1230, state:"MH"}},
    {Id:106, Name:"Ramya", address:{city:"Nanded", pin:4561, state:"MH"}}
])

// Insert array
db.employee.insertOne({
    Id:107,
    Name:"Priya",
    hobbies:["dancing","reading"]
})

// SQL: SELECT * FROM employee;
db.employee.find()               // Display all documents

// SQL: SELECT * FROM employee WHERE Name='Raj';
db.employee.find({Name:"Raj"})   // Find matching documents

// SQL: SELECT * FROM employee WHERE Id=101;
db.employee.find({Id:101})

// Find using multiple conditions
db.employee.find({Name:"Raj", Id:101})

// Find a single matching document
db.employee.findOne({Id:101})

// Access nested document fields
db.employee.find({"address.city":"Pune"})

// Find documents containing a particular array value
db.employee.find({hobbies:"reading"})

// Find documents containing a particular array
db.employee.find({hobbies:["dancing","reading"]})

// SQL: DROP TABLE employee;
db.employee.drop()               // Delete collection

// SQL: DROP DATABASE company;
db.dropDatabase()                // Delete current database
