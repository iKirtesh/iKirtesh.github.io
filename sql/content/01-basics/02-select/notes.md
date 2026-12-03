# 2. SELECT

> [!NOTE]
> SELECT only reads data. It never changes the stored table.

## What it does
`SELECT` retrieves data. The result set is itself a temporary table.

```sql
SELECT columns          -- what to return
FROM table_name;        -- where the data lives
```

> [!TIP]
> Prefer named columns over `SELECT *` in application code.

## All columns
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

## Chosen columns
The order of columns in the result follows the order you write them.
```sql
SELECT name, salary FROM employees;
```
Output:
```text
 name  | salary 
-------+--------
 Asha  |  70000
 Ravi  |  45000
 Neha  |  90000
 Imran |  55000
 Sara  |  60000
```

## Expressions and aliases
You can calculate values per row. `AS` gives the result column a name (an **alias**). The original table is unchanged.
```sql
SELECT name, salary * 12 AS yearly_salary FROM employees;
```
Output:
```text
 name  | yearly_salary 
-------+---------------
 Asha  |        840000
 Ravi  |        540000
 Neha  |       1080000
 Imran |        660000
 Sara  |        720000
```

## String concatenation
- PostgreSQL: `||`
- MySQL: `CONCAT()`

With `||`, if any part is NULL the whole result becomes NULL.
```sql
SELECT name || ' - ' || department AS label FROM employees;
```
Output:
```text
     label     
---------------
 Asha - IT
 Ravi - HR
 Neha - IT
 Imran - Sales
 NULL
```

## Integer division trap
Dividing two integers truncates the decimal part.
```sql
SELECT 7 / 2 AS whole, 7 / 2.0 AS decimal_result;
```
Output:
```text
 whole |   decimal_result   
-------+--------------------
     3 | 3.5000000000000000
```

## Quotes
- Single quotes `'Pune'` → string literal
- Double quotes `"Name"` → identifier (column/table name) in standard SQL and PostgreSQL

## Why avoid SELECT * in application code?
- Transfers more data than needed
- Can prevent the use of a covering index
- Breaks when columns are added, removed or reordered

**Can SELECT run without FROM?**  
Yes in PostgreSQL and MySQL: `SELECT 1 + 1;` or `SELECT NOW();`

> [!WARNING]
> Integer division drops the decimals. Cast or use a decimal literal if you need the fractional part.

## Explain it to someone
> "SELECT is how I ask the database to show me specific columns (or calculations) from a table. It only reads; it never changes the stored data."

## Interview questions
**Does an alias permanently rename the column?**  
No. It only renames the column in that query's result set.

**Why is SELECT * discouraged in production?**  
Performance, index usage and fragility to schema changes.

> [!IMPORTANT]
> To show a 10% raise: `salary * 1.10 AS new_salary`.

## Practice
1. Show each employee's name and city.
2. Show name and salary after a 10% raise.

<details><summary>Answers</summary>

```sql
SELECT name, city FROM employees;
SELECT name, salary * 1.10 AS new_salary FROM employees;
```
</details>
