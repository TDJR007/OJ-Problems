-- Write your PostgreSQL query statement below
update 
    salary sl 
    set sex = case 
        when lower(sl.sex) = 'm' then 'f'
        when lower(sl.sex) = 'f' then 'm'
        -- when lower(sl.sex) = 'f1' then 'f'
    end 
