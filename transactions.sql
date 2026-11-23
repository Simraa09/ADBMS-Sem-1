/*
BEGIN or START TRANSACTION :- To execute multiple statements as a single transaction.. we must explicitly stat the transaction
COMMIT :- Saves all changes made during the transaction
ROLLBACK :-Undos all the changes which are not commited..
SAVEPOINT :- 
*/

CREATE database TCL;
USE TCL;
CREATE table orders(order_id INT PRIMARY KEY, Ccustomer_Name varchar(100), status varchar(100));
desc orders;

set autocommit = 0;
/* In MySQL auto commit is enabled by default which means whenever we execute any SQL statement is automatically commited
So to disable this we use this command..
We cannot disable the auto comit mode on DDL commands
*/

-- Start transaction
BEGIN;
INSERT into orders values (101, 'Geet', 'Pending');
INSERT into orders values (102, 'Bob', 'Pending');
select * from orders;
ROLLBACK;
-- Gave blank table when executed select statement.. as rollback undo all the things done under the begin statement
-- thats why we commit before rollback

BEGIN;
INSERT into orders values (101, 'Geet', 'Pending');
INSERT into orders values (102, 'Bob', 'Pending');
select * from orders;
COMMIT;
INSERT into orders values (103, 'Alice', 'Pending');
INSERT into orders values (104, 'Raj', 'Pending');
UPDATE orders set Ccustomer_name = "Ram" where order_id = 104;
ROLLBACK;
-- Now when we execute rollback.. it wont undi the statements which are commited. but the commands which are not comited will be undoed

INSERT into orders values (105, 'Pooja', 'Pending');
INSERT into orders values (106, 'Mayra', 'Pending');
SAVEPOINT sp1;
update orders set status = "done" where order_id = 105;
delete from orders where order_id = 106;
delete from orders where order_id = 102:
rollback to sp1;
SAVEPOINT sp2;
rollback;

