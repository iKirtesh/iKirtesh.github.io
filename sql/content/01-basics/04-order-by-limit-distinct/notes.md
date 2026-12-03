# 4. ORDER BY, LIMIT, DISTINCT

> [!NOTE]
> Always sort with ORDER BY first, then limit the rows.

## ORDER BY
Sorts the result set. Default is `ASC` (low to high); use `DESC` for high to low.

**Without ORDER BY the row order is not guaranteed**, even if it appears stable.

```sql
SELECT name, salary FROM employees ORDER BY salary DESC;
```
Output:
```text
 name  | salary 
-------+--------
 Neha  |  90000
 Asha  |  70000
 Sara  |  60000
 Imran |  55000
 Ravi  |  45000
```

Multiple columns: later columns only break ties in earlier ones.
```sql
SELECT name, city, salary FROM employees ORDER BY city, salary DESC;
```
Output:
```text
 name  |  city  | salary 
-------+--------+--------
 Imran | Delhi  |  55000
 Ravi  | Mumbai |  45000
 Neha  | Pune   |  90000
 Asha  | Pune   |  70000
 Sara  | Pune   |  60000
```

> [!TIP]
> Add a second sort column when you need deterministic tie-breaking.

## LIMIT and OFFSET
- `LIMIT n` returns at most *n* rows
- `OFFSET m` skips the first *m* rows

Pagination formula: page *p* of size *s* → `LIMIT s OFFSET (p-1)*s`

```sql
SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 2 OFFSET 2;
```
Output:
```text
 name  | salary 
-------+--------
 Sara  |  60000
 Imran |  55000
```

- SQL Server uses `TOP` or `OFFSET … FETCH`
- Large offsets are slow because the skipped rows are still read

## DISTINCT
Removes duplicate **result rows** (the whole selected tuple must match).

```sql
SELECT DISTINCT city FROM employees ORDER BY city;
```
Output:
```text
  city  
--------
 Delhi
 Mumbai
 Pune
```

`SELECT DISTINCT city, department` keeps unique pairs.

## Logical query processing order
You write `SELECT` first, but the engine processes the clauses in this order:

1. FROM / JOIN
2. WHERE
3. GROUP BY
4. HAVING
5. SELECT (aliases are created here)
6. DISTINCT
7. ORDER BY (aliases are available)
8. LIMIT / OFFSET

That is why an alias works in `ORDER BY` but **not** in `WHERE`.

## Second highest salary (classic interview question)
Method 1 — DISTINCT + LIMIT/OFFSET:
```sql
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;
```
Output:
```text
 salary 
--------
  70000
```

Method 2 — subquery (handles ties better and returns NULL if no second value exists):
```sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```
Output:
```text
 second_highest 
----------------
          70000
```

> [!WARNING]
> Without ORDER BY the order of rows is never guaranteed.

## Explain it to someone
> "ORDER BY sorts the rows, LIMIT cuts the list short, and DISTINCT removes duplicate results. For the top 3 I sort first and then limit."

## Interview questions
**What is the logical order of execution of a SELECT query?**  
FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.

**Why can't I use a column alias in the WHERE clause?**  
Because WHERE is evaluated before SELECT (where the alias is created).

> [!IMPORTANT]
> Use OFFSET to skip the ranks above the one you want (e.g. third highest = LIMIT 1 OFFSET 2).

## Practice
1. The lowest-paid employee.
2. The third-highest salary.

<details><summary>Answers</summary>

```sql
SELECT * FROM employees ORDER BY salary LIMIT 1;
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;
```
</details>
