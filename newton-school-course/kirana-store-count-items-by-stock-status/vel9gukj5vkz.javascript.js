-- Write your query below. End it with a semicolon.
select
stock_status(packs*pack_size,reorder_at) as status,
count(*) as items
from items
group by status
order by status ASC;