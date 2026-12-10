// ─── 1 ───
alter table rides
add column tip INTEGER default 0;

insert into rides(ride_id,driver_id,rider_id,ride_date,city,distance_km,fare,status)
values(16,5,17,'2026-10-10','Pune',6.5,190,'Completed');

update rides
set tip=20
where rating = 5;

delete from rides
where status='Cancelled';

select ride_id, driver_id, city, fare, status, rating ,tip 
from rides
where ride_id >= 12
order by ride_id


// ─── 5 ───
ALTER TABLE
INSERT 0 1
UPDATE 6
DELETE 2
 ride_id | driver_id |  city  | fare |  status   | rating | tip 
---------+-----------+--------+------+-----------+--------+-----
      12 |         1 | Delhi  |  380 | Completed |      4 |   0
      13 |         2 | Delhi  |  120 | Completed |      2 |   0
      14 |         4 | Mumbai |  290 | Completed |      5 |  20
      15 |         1 | Delhi  |  450 | Completed |      5 |  20
      16 |         5 | Pune   |  190 | Completed |        |   0
(5 rows)