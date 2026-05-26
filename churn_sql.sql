--  checking total number of rows
SELECT 
    COUNT(*)
FROM
    streamworks_user_data;
SELECT 
    *
FROM
    streamworks_user_data;
-- describe table
describe streamworks_user_data;
-- check for null in all columns 
SELECT 
    SUM(CASE
        WHEN user_id IS NULL OR TRIM(user_id) = '' THEN 1
        ELSE 0
    END) AS user_id,
    SUM(CASE
        WHEN age IS NULL OR TRIM(age) = '' THEN 1
        ELSE 0
    END) AS age,
    SUM(CASE
        WHEN gender IS NULL OR TRIM(gender) = '' THEN 1
        ELSE 0
    END) AS gender,
    SUM(CASE
        WHEN
            signup_date IS NULL
                OR TRIM(signup_date) = ''
        THEN
            1
        ELSE 0
    END) AS signup_date,
    SUM(CASE
        WHEN
            last_active_date IS NULL
                OR TRIM(last_active_date) = ''
        THEN
            1
        ELSE 0
    END) AS last_active_date,
    SUM(CASE
        WHEN country IS NULL OR TRIM(country) = '' THEN 1
        ELSE 0
    END) AS country,
    SUM(CASE
        WHEN
            subscription_type IS NULL
                OR TRIM(subscription_type) = ''
        THEN
            1
        ELSE 0
    END) AS subscription_type,
    SUM(CASE
        WHEN
            average_watch_hours IS NULL
                OR TRIM(average_watch_hours) = ''
        THEN
            1
        ELSE 0
    END) AS average_watch_hours,
    SUM(CASE
        WHEN
            mobile_app_usage_pct IS NULL
                OR TRIM(mobile_app_usage_pct) = ''
        THEN
            1
        ELSE 0
    END) AS mobile_app_usage_pct,
    SUM(CASE
        WHEN
            complaints_raised IS NULL
                OR TRIM(complaints_raised) = ''
        THEN
            1
        ELSE 0
    END) AS complaints_raised,
        SUM(CASE
        WHEN
            monthly_fee IS NULL
                OR TRIM(monthly_fee) = ''
        THEN
            1
        ELSE 0
    END) AS monthly_fee
FROM
    streamworks_user_data;


-- 1. Turn off safe updates
SET SQL_SAFE_UPDATES = 0;

-- Convert empty text and blank spaces to NULL for all columns
UPDATE streamworks_user_data 
SET 
    is_churned =nullif(TRIM(is_churned),''),
    monthly_fee=nullif( TRIM(monthly_fee),''),
    user_id = nullif(trim(user_id),''),
    age=nullif(trim(age),''),
    average_watch_hours=nullif(trim(average_watch_hours),''),
	mobile_app_usage_pct=nullif(trim( mobile_app_usage_pct),''),
     complaints_raised=nullif( complaints_raised,''),
      signup_date=nullif(trim(signup_date),''),
      last_active_date=nullif(trim(last_active_date),'');
	
-- changing datatype for measures and date from text
SET SQL_SAFE_UPDATES = 0;
alter table streamworks_user_data
modify column age int,
modify column user_id int, 
modify column is_churned int,
modify column monthly_fee decimal(10,2),
modify column average_watch_hours float,
modify column  mobile_app_usage_pct float,
modify column complaints_raised float,
modify column  signup_date date,
modify column  last_active_date date;
-- checking for duplicate
SELECT 
    user_id, COUNT(*) AS total
FROM
    streamworks_user_data
GROUP BY user_id
HAVING (user_id > 1)
ORDER BY total;


-- check gender type 
select gender,count(*) from streamworks_user_data
group by gender;
-- group by country
select country ,count(*) from streamworks_user_data
group by country;


-- subscription type
SELECT 
    subscription_type, COUNT(*)
FROM
    streamworks_user_data
GROUP BY subscription_type;

-- anomality if age 
SELECT 
    MIN(age), MAX(age)
FROM
    streamworks_user_data;
-- Check for negative watch times or impossible percentages 
SELECT 
    SUM(CASE
        WHEN
            mobile_app_usage_pct < 0
                OR mobile_app_usage_pct > 100
        THEN
            1
        ELSE 0
    END) AS mobile_app_anomaly,
    SUM(CASE
        WHEN average_watch_hours < 0 THEN 1
        ELSE 0
    END) AS average_watch_negative
FROM
    streamworks_user_data;
-- Users who logged in before they even signed up (Time Travel Anomaly)
SELECT 
    signup_date, last_active_date, user_id, gender
FROM
    streamworks_user_data
WHERE
    last_active_date < signup_date;
    
