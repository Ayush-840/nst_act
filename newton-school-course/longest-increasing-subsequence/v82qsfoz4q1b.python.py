// ─── 3 ───
16
0 8 4 12 2 10 6 14 1 9 5 13 3 11 7 15

// ─── 7 ───
def lengthOfLIS(nums):
    n=len(nums)
    dp=[1]*n
    for i in range(n):
        for j in range(i):
            if nums[i]>nums[j]:
                dp[i]=max(dp[i],dp[j]+1)
    return max(dp)
# Write your code here