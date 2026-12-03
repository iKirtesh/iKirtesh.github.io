# 1. Introduction to SQL

> [!NOTE]
> A database stores data under rules; SQL is the language you use to ask for or change that data.

## What is a database?
A **database** is an organised collection of data. A **DBMS** (Database Management System) is the software that manages it — handling storage, concurrent access, security, backups and recovery (examples: PostgreSQL, MySQL, Oracle, SQL Server).

**Why not just use a spreadsheet or a file?**
- Handles large volumes of data efficiently
- Supports many users at the same time safely
- Enforces rules (no duplicate IDs, valid values)
- Provides controlled access and recovers after crashes

> [!TIP]
> Memorise the five SQL command categories and one example of each.

## Tables, rows and columns
A **relational** database stores data in tables (relations).

- **Column (field / attribute)**: one property of the data, with a fixed data type.
- **Row (record / tuple)**: one complete entry.
- **Primary key**: uniquely identifies each row. Cannot be NULL and cannot repeat.
- **Foreign key**: a column that references a primary (or unique) key in another table. This creates the relationship between tables.
- **Schema**: the structure (tables, columns, constraints). In PostgreSQL it also means a namespace that groups tables.

## What is SQL?
**Structured Query Language**. It is **declarative**: you describe *what* result you want; the database engine decides *how* to produce it (which indexes to use, join order, etc.).

SQL is the language; PostgreSQL, MySQL, SQL Server and Oracle are products that implement it (with small dialect differences).

## SQL command categories
| Type | Full name | Purpose | Common commands |
|------|-----------|---------|-----------------|
| DDL | Data Definition Language | Define or change structure | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| DML | Data Manipulation Language | Change data | `INSERT`, `UPDATE`, `DELETE` |
| DQL | Data Query Language | Read data | `SELECT` |
| DCL | Data Control Language | Manage permissions | `GRANT`, `REVOKE` |
| TCL | Transaction Control Language | Manage transactions | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

Some sources group `SELECT` under DML. Be ready to mention both conventions.

**Interview Q: DELETE vs TRUNCATE vs DROP?**
- `DELETE`: removes rows (optionally with `WHERE`). Can be rolled back, fires triggers, logs each row.
- `TRUNCATE`: removes all rows quickly, usually resets identity, minimal logging, often not rollbackable, no triggers.
- `DROP`: removes the entire table (structure + data).

## Setup (PostgreSQL)
1. Install PostgreSQL (includes the `psql` command-line tool; pgAdmin is the GUI).
2. Create a database: `CREATE DATABASE practice;`
3. Connect: `\c practice` inside psql.

## Sample table used throughout the basics
```sql
CREATE TABLE employees (
    id          INT PRIMARY KEY,
    name        VARCHAR(50) NOT NULL,
    department  VARCHAR(30),
    salary      INT,
    city        VARCHAR(30),
    bonus       INT
);

INSERT INTO employees VALUES
(1, 'Asha',  'IT',    70000, 'Pune',   5000),
(2, 'Ravi',  'HR',    45000, 'Mumbai', NULL),
(3, 'Neha',  'IT',    90000, 'Pune',   0),
(4, 'Imran', 'Sales', 55000, 'Delhi',  3000),
(5, 'Sara',  NULL,    60000, 'Pune',   NULL);
```

- `PRIMARY KEY` and `NOT NULL` are **constraints** — rules the database enforces automatically.
- `INSERT` adds rows; values are supplied in column order.

```sql
SELECT * FROM employees;
```
Output:
```text
 id | name  | department | salary |  city  | bonus 
----+-------+------------+--------+--------+-------
  1 | Asha  | IT         |  70000 | Pune   |  5000
  2 | Ravi  | HR         |  45000 | Mumbai |  NULL
  3 | Neha  | IT         |  90000 | Pune   |     0
  4 | Imran | Sales      |  55000 | Delhi  |  3000
  5 | Sara  | NULL       |  60000 | Pune   |  NULL
```

> [!WARNING]
> SQL dialects differ slightly. Always state which database you are using in an interview.

## Explain it to someone
> "A database stores data in tables with strict rules. SQL is the language I use to ask questions or change the data. I describe the result I want and the engine figures out the best way to get it."

## Interview questions
**What is the difference between DBMS and RDBMS?**  
A DBMS manages data. An RDBMS organises data in related tables and enforces keys and constraints (plus usually ACID transactions).

**SQL vs NoSQL?**  
SQL: fixed schema, joins, strong consistency/ACID. NoSQL: flexible models (document, key-value, graph, wide-column), often chosen for horizontal scaling or flexible data. Many NoSQL systems now support transactions too.

> [!IMPORTANT]
> When you see a command, ask: does it change structure, data, permissions or a transaction?
