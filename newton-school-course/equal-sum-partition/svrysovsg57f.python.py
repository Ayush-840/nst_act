def is_partition_possible(arr):
    l=sum(arr)
    n=len(arr)
    if l%2!=0:
        return False
    else:
        target=l//2
        dp=[[-1]*(target + 1) for _ in range(n)]
        def dfs(i,target):
            if target==0:
                return True
            if i==0:
                return arr[0]==target
            if dp[i][target] != -1:
                return dp[i][target]
            not_take=dfs(i-1,target)
            take=False
            if arr[i]<=target:
                take=dfs(i-1,target-arr[i])
            dp[i][target]=take or not_take
            return dp[i][target]
        return dfs(n-1,target)