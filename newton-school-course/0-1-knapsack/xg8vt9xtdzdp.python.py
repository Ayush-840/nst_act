// ─── 2 ───
def maxVal(weights, values, W):
    n=len(weights)
    dp=[[-1]*(W+1) for _ in range(n)]
    def dfs(i,target):
        if i==0:
            if weights[i] <= target:
                return values[0]
            return 0
        if dp[i][target] != -1:
            return dp[i][target]
        not_take = dfs(i-1,target)
        take = 0
        if weights[i] <= target:
            take = values[i] + dfs(i-1,target-weights[i])
        dp[i][target]=max(take,not_take)
        return dp[i][target]
    return dfs(n-1,W)

// ─── 9 ───
4
10 40 30 50
5 2 6 3
5