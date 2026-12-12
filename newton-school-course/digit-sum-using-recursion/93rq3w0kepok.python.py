// ─── 2 ───
def sum_of_digits(n):
    if n==0:
        return 0
    return (n%10) + sum_of_digits(n//10)

    # write your recursive code here

// ─── 3 ───
1234