// ─── 2 ───
# Your code here
x=input()
y=input()
def longes(x,y):
    m=len(x)
    n=len(y)
    dp=[[-1]* n for _ in range(m)]
    def dfs(i,j):
        if i==m or j==n:
            return 0
        if dp[i][j] != -1:
            return dp[i][j]
        if x[i]==y[j]:
            dp[i][j] = 1 + dfs(i+1,j+1)
        else:
            dp[i][j]=0
        return dp[i][j]
    dfs(0,0)
    ans=0
    for i in range(m):
        for j in range(n):
            ans = max(ans,dfs(i,j))
    return ans
print(longes(x, y))

// ─── 5 ───
4