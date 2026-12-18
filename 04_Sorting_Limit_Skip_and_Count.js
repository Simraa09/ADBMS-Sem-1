use CompanyDB


// SORT - Arrange documents in ascending or descending order
// SQL: SELECT * FROM employee ORDER BY salary ASC;
// SQL: SELECT * FROM employee ORDER BY salary DESC;
db.employee.find().sort({salary: 1})   // Ascending order
db.employee.find().sort({salary: -1})  // Descending order
db.employee.find().sort({Name: 1})     // Alphabetical order
db.employee.find().sort({age: -1})     // Age: highest to lowest


// LIMIT - Display a fixed number of documents
// SQL: SELECT * FROM employee LIMIT 3;
db.employee.find().limit(3)  // Display first 3 documents
db.employee.find().sort({salary: -1}).limit(3)  // Top 3 salaries

// SKIP - Skip a specified number of documents
// SQL: SELECT * FROM employee LIMIT 3 OFFSET 2;
db.employee.find().skip(2)  // Skip first 2 documents
db.employee.find().sort({salary: 1}).skip(2)  // Skip first 2 after sorting

// LIMIT and SKIP together - Pagination
// SQL: LIMIT 3 OFFSET 3;
db.employee.find().skip(0).limit(3)  // First page
db.employee.find().skip(3).limit(3)  // Second page
db.employee.find().skip(6).limit(3)  // Third page

// COUNT - Count matching documents
// SQL: SELECT COUNT(*) FROM employee;
// SQL: SELECT COUNT(*) FROM employee WHERE salary = 3000;
db.employee.countDocuments()  // Count all documents
db.employee.countDocuments({salary: 3000})  // Count matching salary
db.employee.countDocuments({age: {$gt: 24}})  // Count matching age

// DISTINCT - Display unique values
// SQL: SELECT DISTINCT salary FROM employee;
db.employee.distinct("Name")  // Display unique employee names
db.employee.distinct("salary")  // Display unique salary values

// MIN and MAX using sorting
db.employee.find().sort({salary: 1}).limit(1)   // Lowest salary
db.employee.find().sort({salary: -1}).limit(1)  // Highest salary

/*
Quick revision:
    - sort(1) – Ascending; sort(-1) – Descending.
    - limit(n) – Displays only n documents.
    - skip(n) – Skips the first n documents.
    - countDocuments() – Counts documents.
    - distinct() – Returns unique values.
    - sort() + limit(1) – Can be used to find minimum and maximum records.
*/