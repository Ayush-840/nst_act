// ─── 10 ───
def minFallingPathSum(grid):    
    n=len(grid)
    for i in range(1,n):
        for j in range(n):
            if j!=0 and j!=n-1:
                grid[i][j]=min(grid[i][j]+grid[i-1][j],grid[i][j]+grid[i-1][j-1],grid[i][j]+grid[i-1][j+1])
            elif j==0:
                grid[i][j]=min(grid[i][j]+grid[i-1][j],grid[i][j]+grid[i-1][j+1])
            elif j==n-1:
                grid[i][j]=min(grid[i][j]+grid[i-1][j],grid[i][j]+grid[i-1][j-1])
    return min(grid[-1])

// ─── 13 ───
12