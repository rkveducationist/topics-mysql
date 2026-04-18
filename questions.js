const questions = [

/* =========================
MCQ - DATABASE & TABLE
========================= */

{
type:"mcq",
question:"Which command is used to create a database?",
options:["CREATE DATABASE","MAKE DATABASE","NEW DATABASE","INIT DATABASE"],
answer:"CREATE DATABASE",
hint:"Start with CREATE"
},

{
type:"mcq",
question:"Which command is used to select a database?",
options:["USE","SELECT","OPEN","CONNECT"],
answer:"USE",
hint:"USE db_name"
},

{
type:"mcq",
question:"Which command is used to create a table?",
options:["CREATE TABLE","MAKE TABLE","NEW TABLE","INIT TABLE"],
answer:"CREATE TABLE",
hint:"Structure creation"
},

{
type:"mcq",
question:"Which constraint ensures unique values?",
options:["UNIQUE","PRIMARY KEY","NOT NULL","DEFAULT"],
answer:"UNIQUE",
hint:"No duplicates"
},

{
type:"mcq",
question:"Which constraint is both UNIQUE and NOT NULL?",
options:["PRIMARY KEY","FOREIGN KEY","DEFAULT","CHECK"],
answer:"PRIMARY KEY",
hint:"Unique identifier"
},

{
type:"mcq",
question:"Which constraint links two tables?",
options:["FOREIGN KEY","PRIMARY KEY","UNIQUE","DEFAULT"],
answer:"FOREIGN KEY",
hint:"Reference relation"
},

{
type:"mcq",
question:"Which keyword gives default value?",
options:["DEFAULT","SET","VALUE","AUTO"],
answer:"DEFAULT",
hint:"Auto assign"
},

{
type:"mcq",
question:"Which keyword auto increments value?",
options:["AUTO_INCREMENT","INCREMENT","AUTO","SERIAL"],
answer:"AUTO_INCREMENT",
hint:"Auto number"
},

/* =========================
MCQ - INSERT
========================= */

{
type:"mcq",
question:"Which command inserts data?",
options:["INSERT","ADD","PUT","SET"],
answer:"INSERT",
hint:"Insert rows"
},

{
type:"mcq",
question:"Which keyword is used with INSERT?",
options:["VALUES","DATA","INPUT","ROW"],
answer:"VALUES",
hint:"INSERT INTO ... VALUES"
},

{
type:"mcq",
question:"Which insert type adds multiple rows?",
options:["Multiple VALUES","Single VALUES","Bulk SELECT","None"],
answer:"Multiple VALUES",
hint:"Comma separated"
},

/* =========================
MCQ - SELECT
========================= */

{
type:"mcq",
question:"Which command retrieves data?",
options:["SELECT","GET","FETCH","SHOW"],
answer:"SELECT",
hint:"Main query"
},

{
type:"mcq",
question:"Which symbol selects all columns?",
options:["*","ALL","#","%"],
answer:"*",
hint:"SELECT *"
},

{
type:"mcq",
question:"Which clause filters records?",
options:["WHERE","FILTER","CHECK","LIMIT"],
answer:"WHERE",
hint:"Condition"
},

/* =========================
MCQ - CONDITIONS
========================= */

{
type:"mcq",
question:"Which operator checks multiple values?",
options:["IN","BETWEEN","LIKE","="],
answer:"IN",
hint:"List values"
},

{
type:"mcq",
question:"Which operator checks range?",
options:["BETWEEN","IN","LIKE","="],
answer:"BETWEEN",
hint:"Range"
},

{
type:"mcq",
question:"Which operator excludes values?",
options:["NOT IN","IN","BETWEEN","LIKE"],
answer:"NOT IN",
hint:"Exclude"
},

{
type:"mcq",
question:"Which keyword checks NULL values?",
options:["IS NULL","= NULL","NULL","CHECK NULL"],
answer:"IS NULL",
hint:"Null check"
},

{
type:"mcq",
question:"Which operator matches pattern?",
options:["LIKE","IN","BETWEEN","="],
answer:"LIKE",
hint:"Pattern search"
},

/* =========================
MCQ - TABLE INFO
========================= */

{
type:"mcq",
question:"Which command shows tables?",
options:["SHOW TABLES","DISPLAY TABLES","LIST TABLES","GET TABLES"],
answer:"SHOW TABLES",
hint:"Database tables"
},

{
type:"mcq",
question:"Which command describes table structure?",
options:["DESC","SHOW","INFO","DETAIL"],
answer:"DESC",
hint:"DESC table_name"
},

/* =========================
CODING - DATABASE
========================= */

{
type:"code",
question:"Create database",

required:["create database"],

hint:"Basic syntax",

solution:`CREATE DATABASE sql_course_db;`
},

{
type:"code",
question:"Use database",

required:["use"],

hint:"Select DB",

solution:`USE sql_course_db;`
},

/* =========================
CODING - TABLE
========================= */

{
type:"code",
question:"Create departments table",

required:["create table","primary key"],

hint:"Dept table",

solution:`CREATE TABLE departments (
  dept_id INT PRIMARY KEY AUTO_INCREMENT,
  dept_name VARCHAR(100),
  location VARCHAR(100)
);`
},

{
type:"code",
question:"Create students table with foreign key",

required:["foreign key"],

hint:"Relation",

solution:`CREATE TABLE students (
  student_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);`
},

/* =========================
CODING - INSERT
========================= */

{
type:"code",
question:"Insert single record",

required:["insert"],

hint:"Single row",

solution:`INSERT INTO students (name, dept_id)
VALUES ('Ravi',1);`
},

{
type:"code",
question:"Insert multiple records",

required:["insert"],

hint:"Multiple rows",

solution:`INSERT INTO students (name, dept_id)
VALUES 
('Ravi',1),
('Ram',2);`
},

/* =========================
CODING - SELECT
========================= */

{
type:"code",
question:"Select all records",

required:["select"],

hint:"All rows",

solution:`SELECT * FROM students;`
},

{
type:"code",
question:"Select specific columns",

required:["select"],

hint:"Columns only",

solution:`SELECT name, dept_id FROM students;`
},

{
type:"code",
question:"Select with WHERE condition",

required:["where"],

hint:"Filter data",

solution:`SELECT * FROM students
WHERE dept_id = 1;`
},

{
type:"code",
question:"Select using IN",

required:["in"],

hint:"Multiple values",

solution:`SELECT * FROM students
WHERE dept_id IN (1,2);`
},

{
type:"code",
question:"Select using BETWEEN",

required:["between"],

hint:"Range",

solution:`SELECT * FROM students
WHERE age BETWEEN 20 AND 25;`
},

{
type:"code",
question:"Select using NOT IN",

required:["not in"],

hint:"Exclude",

solution:`SELECT * FROM students
WHERE dept_id NOT IN (1);`
},

{
type:"code",
question:"Select using LIKE",

required:["like"],

hint:"Pattern search",

solution:`SELECT * FROM students
WHERE name LIKE 'R%';`
},

{
type:"code",
question:"Check NULL values",

required:["is null"],

hint:"Null check",

solution:`SELECT * FROM students
WHERE phone IS NULL;`
}

];