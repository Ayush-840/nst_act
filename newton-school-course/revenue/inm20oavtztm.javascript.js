// ─── 4 ───


select
origin,
destination,
sum(revenue) as total_revenue,
sum(seats_sold) as total_seats_sold
from Flights
group by origin ,destination;


// ─── 7 ───
  origin   | destination | total_revenue | total_seats_sold 
-----------+-------------+---------------+------------------
 Paris     | Madrid      |      47500.00 |              515
 Frankfurt | Rome        |      44000.00 |              475
 Doha      | Paris       |      55000.00 |              520
 Dubai     | London      |      66000.00 |              620
 Singapore | Tokyo       |      63500.00 |              580
(5 rows)