const sqlData = {

"Introduction to SQL":[

{

title:"Introduction to SQL",

youtube:"Telusko SQL Full Course",

notes:[

"SQL stands for Structured Query Language.",

"SQL is used to communicate with relational databases.",

"It is used to Create, Read, Update and Delete (CRUD) data.",

"Popular Databases: MySQL, Oracle, SQL Server, PostgreSQL."

],

syntax:`-- Connect to Database
USE database_name;
`,

example:`SHOW DATABASES;
SHOW TABLES;
`,

practice:[
"HackerRank SQL Basic",
"SQLBolt Lesson 1",
"LeetCode Database"
],

interview:[

"What is SQL?",

"What is DBMS?",

"What is RDBMS?",

"Difference between SQL and MySQL?",

"What are SQL commands?"

]

}

],

"DDL Commands":[

{

title:"DDL Commands",

youtube:"Gate Smashers DDL Commands",

notes:[

"DDL stands for Data Definition Language.",

"It defines database objects.",

"Commands: CREATE, ALTER, DROP, TRUNCATE, RENAME."

],

syntax:`CREATE TABLE Student(
id INT,
name VARCHAR(50)
);

ALTER TABLE Student
ADD age INT;

DROP TABLE Student;

TRUNCATE TABLE Student;

RENAME TABLE Student TO Students;
`,

example:`CREATE DATABASE College;

CREATE TABLE Employee(
id INT,
name VARCHAR(50)
);
`,

practice:[
"HackerRank Basic Select",
"SQLBolt CREATE TABLE"
],

interview:[

"What is DDL?",

"Difference between DROP and TRUNCATE?",

"Difference between DELETE and TRUNCATE?"

]

}

],

"DML Commands":[

{

title:"DML Commands",

youtube:"Telusko DML SQL",

notes:[

"DML stands for Data Manipulation Language.",

"Used to manipulate data inside tables.",

"Commands: INSERT, UPDATE, DELETE."

],

syntax:`INSERT INTO Employee
VALUES(1,'John');

UPDATE Employee
SET salary=50000
WHERE id=1;

DELETE FROM Employee
WHERE id=1;
`,

example:`INSERT INTO Student
VALUES(101,'Ram');
`,

practice:[

"HackerRank SQL",

"SQLBolt INSERT"

],

interview:[

"What is DML?",

"Difference between DELETE and DROP?",

"Can UPDATE modify multiple rows?"

]

}

],

"DCL Commands":[

{

title:"DCL Commands",

youtube:"Gate Smashers DCL",

notes:[

"DCL stands for Data Control Language.",

"Used for permissions.",

"Commands: GRANT, REVOKE."

],

syntax:`GRANT SELECT
ON Employee
TO user1;

REVOKE SELECT
ON Employee
FROM user1;
`,

example:`GRANT ALL
ON Employee
TO Admin;
`,

practice:[

"W3Schools SQL GRANT"

],

interview:[

"What is DCL?",

"What is GRANT?",

"What is REVOKE?"

]

}

],

"TCL Commands":[

{

title:"TCL Commands",

youtube:"Gate Smashers TCL SQL",

notes:[

"TCL stands for Transaction Control Language.",

"Commands: COMMIT, ROLLBACK, SAVEPOINT."

],

syntax:`COMMIT;

ROLLBACK;

SAVEPOINT A;
`,

example:`UPDATE Employee
SET Salary=60000;

ROLLBACK;
`,

practice:[

"HackerRank Transactions"

],

interview:[

"What is COMMIT?",

"What is ROLLBACK?",

"What is SAVEPOINT?"

]

}

],

"Constraints":[

{

title:"Constraints",

youtube:"Telusko SQL Constraints",

notes:[

"NOT NULL",

"UNIQUE",

"PRIMARY KEY",

"FOREIGN KEY",

"CHECK",

"DEFAULT"

],

syntax:`CREATE TABLE Student(

id INT PRIMARY KEY,

name VARCHAR(30) NOT NULL,

age INT CHECK(age>18)

);
`,

example:`PRIMARY KEY(id)
`,

practice:[

"SQLBolt Constraints"

],

interview:[

"What is Primary Key?",

"What is Foreign Key?",

"Difference between UNIQUE and PRIMARY KEY?"

]

}

],

"SELECT Statement":[

{

title:"SELECT Statement",

youtube:"Telusko SQL SELECT",

notes:[

"SELECT is used to retrieve data from a table.",

"You can retrieve all columns or selected columns.",

"SELECT * returns every column."

],

syntax:`SELECT column1,column2
FROM table_name;

SELECT * FROM table_name;
`,

example:`SELECT name,salary
FROM Employee;
`,

practice:[
"HackerRank Basic Select",
"SQLBolt SELECT"
],

interview:[

"What is SELECT statement?",

"What does SELECT * do?",

"How do you retrieve specific columns?"

]

}

],

"WHERE Clause":[

{

title:"WHERE Clause",

youtube:"Gate Smashers SQL WHERE Clause",

notes:[

"Filters rows based on conditions.",

"Works with operators like =, >, <, >=, <=, <>, LIKE, IN."

],

syntax:`SELECT *
FROM Employee
WHERE Salary > 50000;
`,

example:`SELECT *
FROM Student
WHERE Marks > 80;
`,

practice:[
"HackerRank WHERE",
"SQLBolt WHERE"
],

interview:[

"What is WHERE clause?",

"Difference between WHERE and HAVING?",

"Can WHERE use aggregate functions?"

]

}

],

"ORDER BY":[

{

title:"ORDER BY",

youtube:"Telusko ORDER BY SQL",

notes:[

"Sorts records.",

"ASC is default order.",

"DESC sorts in descending order."

],

syntax:`SELECT *
FROM Employee
ORDER BY Salary DESC;
`,

example:`SELECT *
FROM Student
ORDER BY Marks ASC;
`,

practice:[
"HackerRank ORDER BY"
],

interview:[

"What is ORDER BY?",

"What is ASC?",

"What is DESC?"

]

}

],

"GROUP BY":[

{

title:"GROUP BY",

youtube:"Gate Smashers GROUP BY",

notes:[

"Groups similar rows.",

"Used with aggregate functions."

],

syntax:`SELECT Department,
COUNT(*)
FROM Employee
GROUP BY Department;
`,

example:`SELECT City,
COUNT(*)
FROM Customer
GROUP BY City;
`,

practice:[
"HackerRank GROUP BY"
],

interview:[

"What is GROUP BY?",

"When do we use GROUP BY?",

"Can GROUP BY work without aggregates?"

]

}

],

"HAVING":[

{

title:"HAVING",

youtube:"Telusko HAVING SQL",

notes:[

"HAVING filters grouped data.",

"Used after GROUP BY."

],

syntax:`SELECT Department,
COUNT(*)
FROM Employee
GROUP BY Department
HAVING COUNT(*) > 5;
`,

example:`SELECT City,
AVG(Salary)
FROM Employee
GROUP BY City
HAVING AVG(Salary)>50000;
`,

practice:[
"HackerRank HAVING"
],

interview:[

"Difference between WHERE and HAVING?",

"When do we use HAVING?"

]

}

],

"Aggregate Functions":[

{

title:"Aggregate Functions",

youtube:"Gate Smashers Aggregate Functions",

notes:[

"COUNT()",

"SUM()",

"AVG()",

"MAX()",

"MIN()"

],

syntax:`SELECT
COUNT(*),
SUM(Salary),
AVG(Salary),
MAX(Salary),
MIN(Salary)
FROM Employee;
`,

example:`SELECT AVG(Marks)
FROM Student;
`,

practice:[
"HackerRank Aggregation"
],

interview:[

"What are aggregate functions?",

"Difference between COUNT(*) and COUNT(column)?"

]

}

],

"String Functions":[

{

title:"String Functions",

youtube:"Telusko String Functions SQL",

notes:[

"UPPER()",

"LOWER()",

"LENGTH()",

"SUBSTRING()",

"CONCAT()",

"TRIM()"

],

syntax:`SELECT
UPPER(Name),
LOWER(Name),
LENGTH(Name)
FROM Employee;
`,

example:`SELECT CONCAT(FirstName,' ',LastName)
FROM Employee;
`,

practice:[
"HackerRank String Functions"
],

interview:[

"What are string functions?",

"What is CONCAT()?",

"What is SUBSTRING()?"

]

}

],

"Date Functions":[

{

title:"Date Functions",

youtube:"Gate Smashers Date Functions SQL",

notes:[

"NOW()",

"CURDATE()",

"DATEDIFF()",

"DATE_ADD()",

"DATE_SUB()",

"YEAR()",

"MONTH()"

],

syntax:`SELECT
NOW(),
CURDATE(),
YEAR(NOW());
`,

example:`SELECT DATEDIFF(
'2026-12-31',
'2026-01-01');
`,

practice:[
"HackerRank Date Functions"
],

interview:[

"What is NOW()?",

"What is DATEDIFF()?",

"What is CURDATE()?"

]

}

],

"Joins":[

{

title:"Joins",

youtube:"Gate Smashers SQL Joins",

notes:[

"Joins combine rows from two or more tables.",

"Types of Joins:",

"INNER JOIN",

"LEFT JOIN",

"RIGHT JOIN",

"FULL OUTER JOIN",

"CROSS JOIN",

"SELF JOIN"

],

syntax:`SELECT e.Name,d.Department
FROM Employee e
INNER JOIN Department d
ON e.DeptID=d.DeptID;
`,

example:`SELECT e.Name,d.Department
FROM Employee e
LEFT JOIN Department d
ON e.DeptID=d.DeptID;
`,

practice:[
"HackerRank Joins",
"LeetCode Database",
"SQLBolt Joins"
],

interview:[

"What is JOIN?",

"Difference between INNER and LEFT JOIN?",

"What is SELF JOIN?",

"What is CROSS JOIN?",

"Difference between LEFT and RIGHT JOIN?"

]

}

],

"Subqueries":[

{

title:"Subqueries",

youtube:"Telusko SQL Subqueries",

notes:[

"A query inside another query.",

"Can be used in SELECT, WHERE and FROM."

],

syntax:`SELECT Name
FROM Employee
WHERE Salary>(
SELECT AVG(Salary)
FROM Employee);
`,

example:`SELECT *
FROM Student
WHERE Marks=(
SELECT MAX(Marks)
FROM Student);
`,

practice:[
"HackerRank Subqueries"
],

interview:[

"What is a Subquery?",

"Types of Subqueries?",

"Correlated vs Non-Correlated?"

]

}

],

"Views":[

{

title:"Views",

youtube:"Gate Smashers SQL Views",

notes:[

"Virtual table.",

"Does not store data physically.",

"Provides security."

],

syntax:`CREATE VIEW HighSalary AS
SELECT *
FROM Employee
WHERE Salary>50000;
`,

example:`SELECT *
FROM HighSalary;
`,

practice:[
"W3Schools Views"
],

interview:[

"What is View?",

"Advantages of View?"

]

}

],

"Indexes":[

{

title:"Indexes",

youtube:"Gate Smashers SQL Indexes",

notes:[

"Improves query performance.",

"Consumes extra storage.",

"Primary Key creates index automatically."

],

syntax:`CREATE INDEX idx_name
ON Employee(Name);
`,

example:`DROP INDEX idx_name;
`,

practice:[
"SQL Index Examples"
],

interview:[

"What is Index?",

"Advantages and Disadvantages?",

"Clustered vs Non-Clustered Index?"

]

}

],

"Stored Procedures":[

{

title:"Stored Procedures",

youtube:"Telusko Stored Procedures",

notes:[

"Reusable SQL block.",

"Improves performance.",

"Supports parameters."

],

syntax:`CREATE PROCEDURE GetEmployees()
BEGIN
SELECT * FROM Employee;
END;
`,

example:`CALL GetEmployees();
`,

practice:[
"MySQL Stored Procedure Tutorial"
],

interview:[

"What is Stored Procedure?",

"Advantages of Stored Procedures?"

]

}

],

"Triggers":[

{

title:"Triggers",

youtube:"Gate Smashers SQL Triggers",

notes:[

"Automatically executes.",

"BEFORE Trigger.",

"AFTER Trigger."

],

syntax:`CREATE TRIGGER trg
BEFORE INSERT
ON Employee
FOR EACH ROW
BEGIN
...
END;
`,

example:`BEFORE INSERT Trigger
`,

practice:[
"MySQL Trigger Examples"
],

interview:[

"What is Trigger?",

"Types of Triggers?"

]

}

],

"Window Functions":[

{

title:"Window Functions",

youtube:"Telusko Window Functions",

notes:[

"ROW_NUMBER()",

"RANK()",

"DENSE_RANK()",

"LAG()",

"LEAD()"

],

syntax:`SELECT Name,
ROW_NUMBER() OVER(
ORDER BY Salary DESC)
FROM Employee;
`,

example:`SELECT Name,
RANK() OVER(
ORDER BY Salary DESC)
FROM Employee;
`,

practice:[
"LeetCode Database",
"HackerRank Advanced SQL"
],

interview:[

"What are Window Functions?",

"Difference between RANK and DENSE_RANK?",

"What is ROW_NUMBER()?"

]

}

],

"CTE":[

{

title:"Common Table Expressions",

youtube:"Gate Smashers SQL CTE",

notes:[

"Temporary Result Set.",

"Improves readability.",

"Recursive CTE."

],

syntax:`WITH Emp AS(
SELECT *
FROM Employee
)
SELECT *
FROM Emp;
`,

example:`WITH TopEmp AS(
SELECT *
FROM Employee
WHERE Salary>50000
)
SELECT * FROM TopEmp;
`,

practice:[
"LeetCode CTE"
],

interview:[

"What is CTE?",

"Difference between CTE and View?",

"What is Recursive CTE?"

]

}

],

"Interview Questions":[

{

title:"Top SQL Interview Questions",

youtube:"SQL Interview Questions Telusko",

notes:[

"Primary Key vs Foreign Key",

"DELETE vs TRUNCATE vs DROP",

"WHERE vs HAVING",

"INNER vs OUTER JOIN",

"Clustered vs Non Clustered Index",

"View vs Table",

"RANK vs DENSE_RANK",

"UNION vs UNION ALL",

"Stored Procedure vs Function",

"CTE vs Subquery"

],

syntax:`-- Practice all above concepts
`,

example:`SELECT *
FROM Employee;
`,

practice:[

"HackerRank SQL",

"LeetCode Database",

"SQLBolt"

],

interview:[

"Most Frequently Asked SQL Interview Questions"

]

}

]

};