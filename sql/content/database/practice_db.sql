-- Practice database (PostgreSQL)
-- Run:  createdb sql_practice
--       psql -d sql_practice -f database/practice_db.sql
-- Safe to re-run: it recreates these tables.

DROP TABLE IF EXISTS order_items, orders, products, customers, employees, departments;

CREATE TABLE departments (
    dept_id    INT PRIMARY KEY,
    dept_name  VARCHAR(30) NOT NULL UNIQUE,
    location   VARCHAR(30) NOT NULL
);

CREATE TABLE employees (
    emp_id      INT PRIMARY KEY,
    name        VARCHAR(50) NOT NULL,
    dept_id     INT REFERENCES departments(dept_id),
    manager_id  INT REFERENCES employees(emp_id),
    salary      INT NOT NULL CHECK (salary > 0),
    bonus       INT,
    city        VARCHAR(30),
    hire_date   DATE NOT NULL
);

CREATE TABLE customers (
    customer_id  INT PRIMARY KEY,
    name         VARCHAR(50) NOT NULL,
    email        VARCHAR(80) UNIQUE,
    city         VARCHAR(30)
);

CREATE TABLE products (
    product_id  INT PRIMARY KEY,
    name        VARCHAR(50) NOT NULL,
    category    VARCHAR(30) NOT NULL,
    price       NUMERIC(10,2) NOT NULL,
    stock       INT NOT NULL
);

CREATE TABLE orders (
    order_id     INT PRIMARY KEY,
    customer_id  INT NOT NULL REFERENCES customers(customer_id),
    order_date   DATE NOT NULL,
    status       VARCHAR(20) NOT NULL
);

CREATE TABLE order_items (
    order_id    INT REFERENCES orders(order_id),
    product_id  INT REFERENCES products(product_id),
    quantity    INT NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
);

INSERT INTO departments VALUES
(10,'IT','Pune'), (20,'HR','Mumbai'), (30,'Sales','Delhi'), (40,'Finance','Pune');

INSERT INTO employees VALUES
(1,'Asha',10,NULL,120000,10000,'Pune','2019-03-15'),
(2,'Ravi',20,1,45000,NULL,'Mumbai','2021-07-01'),
(3,'Neha',10,1,90000,0,'Pune','2020-01-20'),
(4,'Imran',30,1,55000,3000,'Delhi','2022-11-05'),
(5,'Sara',NULL,1,60000,NULL,'Pune','2023-06-12'),
(6,'Vikram',10,3,70000,5000,'Nashik','2022-02-28'),
(7,'Priya',30,4,48000,2000,'Delhi','2023-09-18'),
(8,'Karan',10,3,70000,NULL,'Pune','2024-04-08'),
(9,'Meera',20,2,52000,1500,'Mumbai','2020-08-30'),
(10,'Arjun',30,4,55000,NULL,NULL,'2024-01-10');

INSERT INTO customers VALUES
(1,'Amit Shah','amit@example.com','Pune'),
(2,'Divya Nair','divya@example.com','Mumbai'),
(3,'John Dsouza',NULL,'Goa'),
(4,'Fatima Khan','fatima@example.com','Pune'),
(5,'Rohit Verma','rohit@example.com',NULL);

INSERT INTO products VALUES
(1,'Laptop','Electronics',55000,12),
(2,'Mouse','Electronics',600,150),
(3,'Keyboard','Electronics',1500,0),
(4,'Office Chair','Furniture',7500,20),
(5,'Desk','Furniture',12000,8),
(6,'Notebook','Stationery',60,500),
(7,'Pen Pack','Stationery',120,300);

INSERT INTO orders VALUES
(101,1,'2026-01-15','Delivered'),
(102,2,'2026-02-03','Delivered'),
(103,1,'2026-03-22','Cancelled'),
(104,4,'2026-05-10','Shipped'),
(105,3,'2026-07-01','Delivered'),
(106,1,'2026-09-14','Pending');

INSERT INTO order_items VALUES
(101,1,1),(101,2,2),(102,4,1),(102,6,10),(103,5,1),
(104,2,1),(104,3,1),(105,7,5),(106,6,20);
