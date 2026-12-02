def dfsOfGraph(n, edges):
    adj = {}
    for i in range(n):
        adj[i] = []
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visit = [0] * (n + 1)
    ans = []

    def dfs(node):
        visit[node] = 1
        ans.append(node)
        for nbr in adj[node]:
            if visit[nbr] == 0:
                dfs(nbr)

    for i in range(n):
        if visit[i] == 0:
            dfs(i)

    return ans