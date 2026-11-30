// ─── 2 ───
# 

def dfsOfGraph(n, edges):
    adj = {}

    for i in range(1, n + 1):
        adj[i] = []

    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    ans = []
    maxi = 0
    visited = [0] * (n + 1)

    def dfs(node):
        stack = [node]
        visited[node] = 1

        while stack:
            node = stack.pop()
            ans.append(node)

            for ni in adj[node]:
                if visited[ni] == 0:
                    visited[ni] = 1
                    stack.append(ni)

    for i in range(1, n + 1):
        if visited[i] == 0:
            dfs(i)

            if len(ans) > maxi:
                maxi = len(ans)

            ans = []

    return maxi


t = int(input())

for _ in range(t):
    n, m = map(int, input().split())

    edges = []

    for i in range(m):
        u, v = map(int, input().split())
        edges.append([u, v])

    print(dfsOfGraph(n, edges))

// ─── 15 ───
2