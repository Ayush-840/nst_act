// ─── 6 ───
def countPartitions(nums, d):
    n=len(nums)
    total=sum(nums)
    if total < d or (total - d) % 2 != 0:
        return 0
    k=(total-d)//2
    dp=[[-1]*(k+1) for _ in range(n)]
    def dfs(i,target):
        # if target==0:
        #     return 1
        if i == 0:
            if target == 0 and nums[0] == 0:
                return 2
            if target == 0 or nums[0] == target:
                return 1
            return 0
        if dp[i][target] != -1:
            return dp[i][target]
        No_take=dfs(i-1,target)
        take=0
        if nums[i]<= target:
            take = dfs(i-1,target-nums[i])
        dp[i][target]=take+No_take
        return dp[i][target]
    return dfs(n-1,(total-d)//2)

// ─── 10 ───
1