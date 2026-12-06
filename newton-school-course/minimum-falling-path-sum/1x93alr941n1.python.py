// ─── 5 ───
def minFallingPathSum(grid):    
    m=len(grid)
    n=len(grid[0])
    dp=[[-1]*n for _ in range(m)]
    def dfs(i,j):
        if i == m-1:
            return grid[i][j]
        if dp[i][j] != -1:
            return dp[i][j]
            
        down=dfs(i+1,j)
        left=float('inf')
        right=float('inf')
        if j > 0:
            left=dfs(i+1,j-1)
        if j < n-1:
            right = dfs(i+1,j+1)
        dp[i][j] = grid[i][j] + min(down,left,right)
        return dp[i][j]
    ans = float('inf')
    for j in range(n):
        ans= min(ans,dfs(0,j))
    return ans

// ─── 9 ───
12