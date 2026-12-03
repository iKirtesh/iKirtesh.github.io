# Basics: questions and answers

Load `database/practice_db.sql` first. Write your own query before opening the answer.
Outputs are from PostgreSQL. Without ORDER BY, your row order may differ.

## Database preview

How the tables connect:

- `employees.dept_id` → `departments.dept_id`
- `employees.manager_id` → `employees.emp_id`
- `orders.customer_id` → `customers.customer_id`
- `order_items.order_id` → `orders.order_id`
- `order_items.product_id` → `products.product_id`

### departments (4 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| dept_id | integer | No | Primary key |
| dept_name | character varying(30) | No | Unique |
| location | character varying(30) | No | - |

**Data**

| dept_id | dept_name | location |
|---|---|---|
| 10 | IT | Pune |
| 20 | HR | Mumbai |
| 30 | Sales | Delhi |
| 40 | Finance | Pune |

### employees (10 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| emp_id | integer | No | Primary key |
| name | character varying(50) | No | - |
| dept_id | integer | Yes | Foreign key |
| manager_id | integer | Yes | Foreign key |
| salary | integer | No | Check |
| bonus | integer | Yes | - |
| city | character varying(30) | Yes | - |
| hire_date | date | No | - |

**Data**

| emp_id | name | dept_id | manager_id | salary | bonus | city | hire_date |
|---|---|---|---|---|---|---|---|
| 1 | Asha | 10 | NULL | 120000 | 10000 | Pune | 2019-03-15 |
| 2 | Ravi | 20 | 1 | 45000 | NULL | Mumbai | 2021-07-01 |
| 3 | Neha | 10 | 1 | 90000 | 0 | Pune | 2020-01-20 |
| 4 | Imran | 30 | 1 | 55000 | 3000 | Delhi | 2022-11-05 |
| 5 | Sara | NULL | 1 | 60000 | NULL | Pune | 2023-06-12 |
| 6 | Vikram | 10 | 3 | 70000 | 5000 | Nashik | 2022-02-28 |
| 7 | Priya | 30 | 4 | 48000 | 2000 | Delhi | 2023-09-18 |
| 8 | Karan | 10 | 3 | 70000 | NULL | Pune | 2024-04-08 |
| 9 | Meera | 20 | 2 | 52000 | 1500 | Mumbai | 2020-08-30 |
| 10 | Arjun | 30 | 4 | 55000 | NULL | NULL | 2024-01-10 |

### customers (5 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| customer_id | integer | No | Primary key |
| name | character varying(50) | No | - |
| email | character varying(80) | Yes | Unique |
| city | character varying(30) | Yes | - |

**Data**

| customer_id | name | email | city |
|---|---|---|---|
| 1 | Amit Shah | amit@example.com | Pune |
| 2 | Divya Nair | divya@example.com | Mumbai |
| 3 | John Dsouza | NULL | Goa |
| 4 | Fatima Khan | fatima@example.com | Pune |
| 5 | Rohit Verma | rohit@example.com | NULL |

### products (7 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| product_id | integer | No | Primary key |
| name | character varying(50) | No | - |
| category | character varying(30) | No | - |
| price | numeric(10,2) | No | - |
| stock | integer | No | - |

**Data**

| product_id | name | category | price | stock |
|---|---|---|---|---|
| 1 | Laptop | Electronics | 55000.00 | 12 |
| 2 | Mouse | Electronics | 600.00 | 150 |
| 3 | Keyboard | Electronics | 1500.00 | 0 |
| 4 | Office Chair | Furniture | 7500.00 | 20 |
| 5 | Desk | Furniture | 12000.00 | 8 |
| 6 | Notebook | Stationery | 60.00 | 500 |
| 7 | Pen Pack | Stationery | 120.00 | 300 |

### orders (6 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| order_id | integer | No | Primary key |
| customer_id | integer | No | Foreign key |
| order_date | date | No | - |
| status | character varying(20) | No | - |

**Data**

| order_id | customer_id | order_date | status |
|---|---|---|---|
| 101 | 1 | 2026-01-15 | Delivered |
| 102 | 2 | 2026-02-03 | Delivered |
| 103 | 1 | 2026-03-22 | Cancelled |
| 104 | 4 | 2026-05-10 | Shipped |
| 105 | 3 | 2026-07-01 | Delivered |
| 106 | 1 | 2026-09-14 | Pending |

### order_items (9 rows)

**Columns**

| Column | Type | Can be NULL | Key / rule |
|---|---|---|---|
| order_id | integer | No | Primary key, Foreign key |
| product_id | integer | No | Primary key, Foreign key |
| quantity | integer | No | Check |

**Data**

| order_id | product_id | quantity |
|---|---|---|
| 101 | 1 | 1 |
| 101 | 2 | 2 |
| 102 | 4 | 1 |
| 102 | 6 | 10 |
| 103 | 5 | 1 |
| 104 | 2 | 1 |
| 104 | 3 | 1 |
| 105 | 7 | 5 |
| 106 | 6 | 20 |

## SELECT

### Q1. Show all departments.
<details><summary>Answer</summary>

```sql
SELECT * FROM departments;
```
```text
 dept_id | dept_name | location 
---------+-----------+----------
      10 | IT        | Pune
      20 | HR        | Mumbai
      30 | Sales     | Delhi
      40 | Finance   | Pune
```
</details>

### Q2. Show each employee's name and salary.
<details><summary>Answer</summary>

```sql
SELECT name, salary FROM employees;
```
```text
  name  | salary 
--------+--------
 Asha   | 120000
 Ravi   |  45000
 Neha   |  90000
 Imran  |  55000
 Sara   |  60000
 Vikram |  70000
 Priya  |  48000
 Karan  |  70000
 Meera  |  52000
 Arjun  |  55000
```
</details>

### Q3. Show yearly salary for each employee.
<details><summary>Answer</summary>

```sql
SELECT name, salary * 12 AS yearly_salary FROM employees;
```
```text
  name  | yearly_salary 
--------+---------------
 Asha   |       1440000
 Ravi   |        540000
 Neha   |       1080000
 Imran  |        660000
 Sara   |        720000
 Vikram |        840000
 Priya  |        576000
 Karan  |        840000
 Meera  |        624000
 Arjun  |        660000
```
</details>

### Q4. Show product name, price and price with 18% tax.
<details><summary>Answer</summary>

```sql
SELECT name, price, ROUND(price * 1.18, 2) AS price_with_tax FROM products;
```
```text
     name     |  price   | price_with_tax 
--------------+----------+----------------
 Laptop       | 55000.00 |       64900.00
 Mouse        |   600.00 |         708.00
 Keyboard     |  1500.00 |        1770.00
 Office Chair |  7500.00 |        8850.00
 Desk         | 12000.00 |       14160.00
 Notebook     |    60.00 |          70.80
 Pen Pack     |   120.00 |         141.60
```
</details>

## WHERE and operators

### Q5. Employees earning more than 60000.
<details><summary>Answer</summary>

```sql
SELECT name, salary FROM employees WHERE salary > 60000;
```
```text
  name  | salary 
--------+--------
 Asha   | 120000
 Neha   |  90000
 Vikram |  70000
 Karan  |  70000
```
</details>

### Q6. IT employees (dept_id 10) living in Pune.
<details><summary>Answer</summary>

```sql
SELECT name FROM employees WHERE dept_id = 10 AND city = 'Pune';
```
```text
 name  
-------
 Asha
 Neha
 Karan
```
</details>

### Q7. Customers from Pune or Mumbai.
<details><summary>Answer</summary>

```sql
SELECT name, city FROM customers WHERE city IN ('Pune', 'Mumbai');
```
```text
    name     |  city  
-------------+--------
 Amit Shah   | Pune
 Divya Nair  | Mumbai
 Fatima Khan | Pune
```
</details>

### Q8. Products priced from 500 to 8000.
<details><summary>Answer</summary>

```sql
SELECT name, price FROM products WHERE price BETWEEN 500 AND 8000;
```
```text
     name     |  price  
--------------+---------
 Mouse        |  600.00
 Keyboard     | 1500.00
 Office Chair | 7500.00
```
</details>

### Q9. Employees whose name ends with 'a'.
<details><summary>Answer</summary>

```sql
SELECT name FROM employees WHERE name LIKE '%a';
```
```text
 name  
-------
 Asha
 Neha
 Sara
 Priya
 Meera
```
</details>

### Q10. Employees hired in 2023 or later.
<details><summary>Answer</summary>

```sql
SELECT name, hire_date FROM employees WHERE hire_date >= '2023-01-01';
```
```text
 name  | hire_date  
-------+------------
 Sara  | 2023-06-12
 Priya | 2023-09-18
 Karan | 2024-04-08
 Arjun | 2024-01-10
```
</details>

### Q11. Products that are out of stock.
<details><summary>Answer</summary>

```sql
SELECT name FROM products WHERE stock = 0;
```
```text
   name   
----------
 Keyboard
```
</details>

### Q12. Orders that are neither Delivered nor Cancelled.
<details><summary>Answer</summary>

```sql
SELECT order_id, status FROM orders WHERE status NOT IN ('Delivered', 'Cancelled');
```
```text
 order_id | status  
----------+---------
      104 | Shipped
      106 | Pending
```
</details>

## ORDER BY, LIMIT, DISTINCT

### Q13. Employees from highest to lowest salary, ties by name.
<details><summary>Answer</summary>

```sql
SELECT name, salary FROM employees ORDER BY salary DESC, name;
```
```text
  name  | salary 
--------+--------
 Asha   | 120000
 Neha   |  90000
 Karan  |  70000
 Vikram |  70000
 Sara   |  60000
 Arjun  |  55000
 Imran  |  55000
 Meera  |  52000
 Priya  |  48000
 Ravi   |  45000
```
</details>

### Q14. The 3 most expensive products.
<details><summary>Answer</summary>

```sql
SELECT name, price FROM products ORDER BY price DESC LIMIT 3;
```
```text
     name     |  price   
--------------+----------
 Laptop       | 55000.00
 Desk         | 12000.00
 Office Chair |  7500.00
```
</details>

### Q15. Second highest salary.
<details><summary>Answer</summary>

```sql
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;
```
```text
 salary 
--------
  90000
```
</details>

### Q16. List the different product categories.
<details><summary>Answer</summary>

```sql
SELECT DISTINCT category FROM products ORDER BY category;
```
```text
  category   
-------------
 Electronics
 Furniture
 Stationery
```
</details>

### Q17. The most recently hired employee.
<details><summary>Answer</summary>

```sql
SELECT name, hire_date FROM employees ORDER BY hire_date DESC LIMIT 1;
```
```text
 name  | hire_date  
-------+------------
 Karan | 2024-04-08
```
</details>

### Q18. Page 2 of products, 3 per page, ordered by id.
<details><summary>Answer</summary>

```sql
SELECT product_id, name FROM products ORDER BY product_id LIMIT 3 OFFSET 3;
```
```text
 product_id |     name     
------------+--------------
          4 | Office Chair
          5 | Desk
          6 | Notebook
```
</details>

## NULL handling

### Q19. Employees without a department.
<details><summary>Answer</summary>

```sql
SELECT name FROM employees WHERE dept_id IS NULL;
```
```text
 name 
------
 Sara
```
</details>

### Q20. Customers with no email.
<details><summary>Answer</summary>

```sql
SELECT name FROM customers WHERE email IS NULL;
```
```text
    name     
-------------
 John Dsouza
```
</details>

### Q21. Total pay (salary + bonus), treating missing bonus as 0.
<details><summary>Answer</summary>

```sql
SELECT name, salary + COALESCE(bonus, 0) AS total_pay FROM employees;
```
```text
  name  | total_pay 
--------+-----------
 Asha   |    130000
 Ravi   |     45000
 Neha   |     90000
 Imran  |     58000
 Sara   |     60000
 Vikram |     75000
 Priya  |     50000
 Karan  |     70000
 Meera  |     53500
 Arjun  |     55000
```
</details>

### Q22. Show 'Unknown' when an employee has no city.
<details><summary>Answer</summary>

```sql
SELECT name, COALESCE(city, 'Unknown') AS city FROM employees;
```
```text
  name  |  city   
--------+---------
 Asha   | Pune
 Ravi   | Mumbai
 Neha   | Pune
 Imran  | Delhi
 Sara   | Pune
 Vikram | Nashik
 Priya  | Delhi
 Karan  | Pune
 Meera  | Mumbai
 Arjun  | Unknown
```
</details>

### Q23. Employees not living in Pune, including unknown city.
<details><summary>Answer</summary>

```sql
SELECT name, city FROM employees WHERE city <> 'Pune' OR city IS NULL;
```
```text
  name  |  city  
--------+--------
 Ravi   | Mumbai
 Imran  | Delhi
 Vikram | Nashik
 Priya  | Delhi
 Meera  | Mumbai
 Arjun  | NULL
```
</details>

### Q24. Count all employees and those with a bonus recorded.
<details><summary>Answer</summary>

```sql
SELECT COUNT(*) AS total, COUNT(bonus) AS with_bonus FROM employees;
```
```text
 total | with_bonus 
-------+------------
    10 |          6
```
</details>
