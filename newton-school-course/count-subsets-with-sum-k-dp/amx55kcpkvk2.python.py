// ─── 5 ───
def findWays(nums, k):
    mod = 10**9 + 7
    dp = [0] * (k + 1)
    dp[0] = 1
    for x in nums:
        for s in range(k, x - 1, -1):
            dp[s] = (dp[s] + dp[s - x]) % mod
    return dp[k]

# def findWays(nums, k):
#     n=len(nums)
#     dp=[[-1]*(k+1) for _ in range(n)]
#     def dfs(i,target):
#         if target==0:
#             return 1
#         if i==0:
#             if nums[i]==target:
#                 return 1
#             return 0
#         if dp[i][target] != -1:
#             return dp[i][target]
#         No_take=dfs(i-1,target)
#         take=0
#         if nums[i]<= target:
#             take = dfs(i-1,target-nums[i])
#         dp[i][target]=take+No_take
#         return dp[i][target]
#     return dfs(n-1,k)

// ─── 8 ───
3