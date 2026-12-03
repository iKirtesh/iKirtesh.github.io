# 3. WHERE and operators

> [!NOTE]
> WHERE keeps only the rows for which the condition evaluates to TRUE.

## How WHERE works
The engine evaluates the condition for **every row**. Only rows that produce TRUE are returned. (Remember three-valued logic: TRUE / FALSE / UNKNOWN.)

> [!TIP]
> Always use parentheses when mixing `AND` and `OR`.

## Comparison operators
`=`  `<>` (or `!=`)  `>`  `<`  `>=`  `<=`

```sql
SELECT name, salary FROM employees WHERE salary > 55000;
```
Output:
```text
 name | salary 
------+--------
 Asha |  70000
 Neha |  90000
 Sara |  60000
```

## Logical operators
- `AND` — both conditions must be true
- `OR` — at least one must be true
- `NOT` — reverses a condition

**Precedence**: `AND` is evaluated before `OR`. The two queries below look similar but return different results:

```sql
SELECT name, city, salary FROM employees
WHERE city = 'Delhi' OR city = 'Pune' AND salary > 65000;
```
Output:
```text
 name  | city  | salary 
-------+-------+--------
 Asha  | Pune  |  70000
 Neha  | Pune  |  90000
 Imran | Delhi |  55000
```

```sql
SELECT name, city, salary FROM employees
WHERE (city = 'Delhi' OR city = 'Pune') AND salary > 65000;
```
Output:
```text
 name | city | salary 
------+------+--------
 Asha | Pune |  70000
 Neha | Pune |  90000
```

Always add parentheses when mixing operators.

## IN
Shorthand for a series of `OR`s.
```sql
SELECT name, city FROM employees WHERE city IN ('Mumbai', 'Delhi');
```
Output:
```text
 name  |  city  
-------+--------
 Ravi  | Mumbai
 Imran | Delhi
```

## BETWEEN
**Inclusive** on both ends.
```sql
SELECT name, salary FROM employees WHERE salary BETWEEN 45000 AND 60000;
```
Output:
```text
 name  | salary 
-------+--------
 Ravi  |  45000
 Imran |  55000
 Sara  |  60000
```

## LIKE (pattern matching)
- `%` — any sequence of characters (including empty)
- `_` — exactly one character

| Pattern   | Meaning              |
|-----------|----------------------|
| `'A%'`    | starts with A        |
| `'%a'`    | ends with a          |
| `'%ra%'`  | contains "ra"        |
| `'_a%'`   | second character is a|

```sql
SELECT name FROM employees WHERE name LIKE '_a%';
```
Output:
```text
 name 
------
 Ravi
 Sara
```

- PostgreSQL: `LIKE` is case-sensitive (`ILIKE` for case-insensitive)
- MySQL: usually case-insensitive by default
- A leading `%` often prevents a normal index from being used

> [!WARNING]
> `BETWEEN` includes both endpoints. `NOT BETWEEN` excludes them.

## Explain it to someone
> "WHERE is a filter. The database tests the condition on every row and only keeps the ones where the condition is true."

## Interview questions
**WHERE vs HAVING?**  
`WHERE` filters rows **before** grouping. `HAVING` filters groups **after** `GROUP BY` (and can use aggregate functions).

**Can WHERE be used with UPDATE and DELETE?**  
Yes. Forgetting the `WHERE` clause affects every row in the table.

> [!IMPORTANT]
> To match names ending with "a" write `name LIKE '%a'`.

## Practice
1. Employees in Pune earning more than 65000.
2. Names ending with the letter `a`.
3. Salaries that are **not** between 50000 and 80000.

<details><summary>Answers</summary>

```sql
SELECT * FROM employees WHERE city = 'Pune' AND salary > 65000;
SELECT * FROM employees WHERE name LIKE '%a';
SELECT * FROM employees WHERE salary NOT BETWEEN 50000 AND 80000;
```
</details>
