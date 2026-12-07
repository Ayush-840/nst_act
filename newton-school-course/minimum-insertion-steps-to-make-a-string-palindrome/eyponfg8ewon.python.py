// ─── 2 ───
def minInsertions(s):
    n=len(s)
    dp=[[-1]*n for _ in range(n)]
    ans=0
    def dfs(i,j):
        if i>j:
            return 0
        if i==j:
            return 1
        if dp[i][j] != -1:
            return dp[i][j]
        if s[i]==s[j]:
            dp[i][j] = 2 + dfs(i+1,j-1)
        else:
            dp[i][j] = max(dfs(i+1,j),dfs(i,j-1))
        return dp[i][j]

    # return dfs(0,n-1)
    return n - dfs(0,n-1)

// ─── 6 ───
2