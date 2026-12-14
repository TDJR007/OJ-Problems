**Question**: Write an SQL query to find customers who ordered more than 2 items (by quantity) in any order. Expected output: A list of customers with their OrderID.

![Schema](./schema-rj.png)

## Initial Solution Von Mir

```sql

-- select * from Customers c

-- select count(distinct(orderID)) from Orders -- 5

-- select o.OrderID, od.ProductName, od.Quantity from Orders o
-- inner join "Order Details" od on o.OrderID = od.OrderID 

/*select o.OrderID, od.ProductName, od.Quantity from Orders o
inner join "Order Details" od on o.OrderID = od.OrderID
group by o.OrderId
having sum(od.Quantity) > 2*/

/*select o.OrderID from Orders o
inner join "Order Details" od on o.OrderID = od.OrderID
group by o.OrderId
having sum(od.Quantity) > 2*/

/*select c.CustomerID, c.Name, o.OrderID from Customers c
inner join orders o on o.CustomerID = c.CustomerID 
where o.OrderID in (
	select o.OrderID from Orders o
	inner join "Order Details" od on o.OrderID = od.OrderID
	group by o.OrderId
	having sum(od.Quantity) > 2
)*/

with orders_with_quantity_above_2 as (
select o.OrderID from Orders o
	inner join "Order Details" od on o.OrderID = od.OrderID
	group by o.OrderId
	having sum(od.Quantity) > 2
)
select c.CustomerID, c.Name, o.OrderID from Customers c
inner join orders o on o.CustomerID = c.CustomerID 
where o.OrderID in (select OrderId from orders_with_quantity_above_2)
```

