let category = null;
    if (process.argv[3] === '--category') {
        category = process.argv[4];
        result = expenses.filter(function(expense) {
            return expense.category === category;
        });
    }
    let sum = 0;
    result.forEach(function(expense) {
        sum = sum + expense.amount;
    });
    if (category !== null) {
        console.log('Total (' + category + '): ' + sum);
    } else {
        console.log('Total: ' + sum);
    }
}