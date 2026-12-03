# 5. NULL handling

> [!NOTE]
> NULL means unknown or missing. It is not the same as zero or an empty string.

## What is NULL?
NULL represents an **unknown or missing** value.
- Neha's bonus is `0` → we know the bonus is zero
- Ravi's bonus is NULL → we do not know the bonus

(Oracle treats an empty string `''` as NULL; most other databases do not.)

> [!TIP]
> Use `COALESCE` whenever you want a default value instead of NULL.

## Three-valued logic
A condition can evaluate to TRUE, FALSE or **UNKNOWN**.  
Any comparison involving NULL yields UNKNOWN, and `WHERE` only keeps rows that are TRUE.

These return no rows:
```sql
SELECT name FROM employees WHERE bonus = NULL;
SELECT name FROM employees WHERE bonus <> 0;   -- when bonus is NULL
```

Correct way:
```sql
SELECT name FROM employees WHERE bonus IS NULL;
```
Output:
```text
 name 
------
 Ravi
 Sara
```

## NULL in calculations
Any arithmetic operation with NULL produces NULL.  
`COALESCE(a, b, c, …)` returns the first non-NULL argument.

```sql
SELECT name,
       salary + bonus AS wrong_total,
       salary + COALESCE(bonus, 0) AS right_total
FROM employees;
```
Output:
```text
 name  | wrong_total | right_total 
-------+-------------+-------------
 Asha  |       75000 |       75000
 Ravi  |        NULL |       45000
 Neha  |       90000 |       90000
 Imran |       58000 |       58000
 Sara  |        NULL |       60000
```

## Common NULL traps

### 1. Not-equal excludes NULL rows
```sql
SELECT name, department FROM employees WHERE department <> 'IT';
```
Sara is missing because `NULL <> 'IT'` is UNKNOWN.

Fix:
```sql
SELECT name, department FROM employees
WHERE department <> 'IT' OR department IS NULL;
```

### 2. Aggregates ignore NULLs
- `COUNT(*)` counts rows
- `COUNT(column)` skips NULLs
- `SUM`, `AVG`, `MIN`, `MAX` also ignore NULLs

```sql
SELECT COUNT(*) AS all_rows,
       COUNT(bonus) AS with_bonus,
       ROUND(AVG(bonus)) AS avg_known,
       ROUND(AVG(COALESCE(bonus, 0))) AS avg_all
FROM employees;
```
Output:
```text
 all_rows | with_bonus | avg_known | avg_all 
----------+------------+-----------+---------
        5 |          3 |      2667 |    1600
```

### 3. NOT IN with NULL returns nothing
If the list contains a NULL, `NOT IN` evaluates to UNKNOWN for every row and returns an empty result:
```sql
SELECT name FROM employees WHERE city NOT IN ('Pune', NULL);
```

### 4. NULLIF
`NULLIF(a, b)` returns NULL when `a = b`. Useful to avoid divide-by-zero:
```sql
salary / NULLIF(bonus, 0)
```

> [!WARNING]
> Never write `= NULL` or `<> NULL`. Always use `IS NULL` / `IS NOT NULL`.

## Explain it to someone
> "NULL means we don't know the value. You can't compare an unknown with anything and get a definite true or false, so we test for it with IS NULL."

## Interview questions
**Does NULL equal NULL?**  
No. The result is UNKNOWN.

**Where do NULLs sort?**  
Engine-dependent. In PostgreSQL the default is NULLS LAST for ASC and NULLS FIRST for DESC. You can control it with `NULLS FIRST` / `NULLS LAST`.

**What is the difference between COUNT(*) and COUNT(column)?**  
`COUNT(*)` counts every row. `COUNT(column)` counts only non-NULL values in that column.

> [!IMPORTANT]
> Whenever you see a column that can be missing, ask yourself how NULLs should be treated and use IS NULL or COALESCE.

## Practice
1. Employees who have no department.
2. Show the text "Not assigned" when department is NULL.

<details><summary>Answers</summary>

```sql
SELECT * FROM employees WHERE department IS NULL;
SELECT name, COALESCE(department, 'Not assigned') AS department FROM employees;
```
</details>
