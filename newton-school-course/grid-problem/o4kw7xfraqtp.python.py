def count_ways(n, m):
    if n==1 or m==1:
        return 1
    return count_ways(n-1,m) + count_ways(n,m-1)