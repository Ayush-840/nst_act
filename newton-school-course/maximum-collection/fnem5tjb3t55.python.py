def max_coins(grid):
    n = len(grid)
    m = len(grid[0])

    dp = [[-1] * m for _ in range(n)]

    def dfs(i, j):
        if i < 0 or j < 0:
            return float('-inf')

        if i == 0 and j == 0:
            return grid[0][0]

        if dp[i][j] != -1:
            return dp[i][j]
            
        up = dfs(i-1, j)
        left = dfs(i, j-1)

        dp[i][j] = grid[i][j] + max(up, left)

        return dp[i][j]

    return dfs(n-1, m-1)