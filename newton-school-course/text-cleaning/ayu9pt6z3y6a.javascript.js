SELECT dish_name, price
FROM menu_items

WHERE length(trim(dish_name))=11