def minimumTotal(triangle):

    n=len(triangle)
    dp=[[-1]*n for _ in range(n)]

    def dfs(i,j):
        if i ==n-1:
            return triangle[i][j]
        if dp[i][j]!=-1:
            return dp[i][j]
        down=dfs(i+1,j)
        diagon=dfs(i+1,j+1)
        dp[i][j]=triangle[i][j] + min(down,diagon)
        return dp[i][j]
    return dfs(0,0)

    #Write your code here