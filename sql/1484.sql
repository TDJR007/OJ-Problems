-- Write your PostgreSQL query statement below

with products_sold_on_date_cte as (
    select a.sell_date, count(distinct(a.product)) as num_sold
    from Activities a
    group by a.sell_date
),

days_products_cte as (
    select a.sell_date, string_agg(distinct a.product, ',' order by a.product asc) as products
    from Activities a
    group by a.sell_date
)


select psdc.sell_date, psdc.num_sold, dpc.products
from products_sold_on_date_cte psdc
inner join days_products_cte dpc on dpc.sell_date = psdc.sell_date

order by psdc.sell_date asc