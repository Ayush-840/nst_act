// ─── 2 ───
def longestPalindromeSubseq(s):
    n = len(s)

    dp = [[-1] * n for _ in range(n)]
    def dfs(i, j):
        if i > j:
            return 0

        if i == j:
            return 1

        if dp[i][j] != -1:
            return dp[i][j]

        if s[i] == s[j]:
            dp[i][j] = 2 + dfs(i + 1, j - 1)

        else:
            dp[i][j] = max(
                dfs(i + 1, j),
                dfs(i, j - 1)
            )

        return dp[i][j]

    return dfs(0, n - 1)
    # Write your code here


// ─── 3 ───
7
xbcrcdb