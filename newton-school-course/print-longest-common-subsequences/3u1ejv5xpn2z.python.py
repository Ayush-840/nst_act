// ─── 2 ───
def printLCS(text1 , text2):
    m=len(text1)
    n=len(text2)
    dp=[[-1]*(n+1) for _ in range(m+1)]
    def dfs(i,j):
        if i== m or j==n:
            return 0
        if dp[i][j] != -1:
            return dp[i][j]
        if text1[i]==text2[j]:
            dp[i][j]=1+ dfs(i+1,j+1)
        else:
            dp[i][j] = max(dfs(i+1,j),dfs(i,j+1))
        return dp[i][j]
    length=dfs(0,0)
    i=0
    j=0
    ans=""
    while i < m and j<n:
        if text1[i]==text2[j]:
            ans += text1[i]
            i+=1
            j+=1
        elif dfs(i+1,j)> dfs(i,j+1):
            i +=1
        else:
            j += 1
    return ans


// ─── 5 ───
ace