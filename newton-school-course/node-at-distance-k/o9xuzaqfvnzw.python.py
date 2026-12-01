// ─── 2 ───
from collections import deque
def bfs(n, edges, k, s):
    adj = {}
    for i in range(1, n + 1):
        adj[i] = []
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [0] * (n + 1)
    distance = [-1] * (n + 1)

    queue = deque([s])
    visited[s] = 1
    distance[s] = 0
    while queue:
        node = queue.popleft()
        for ni in adj[node]:
            if visited[ni] == 0:
                visited[ni] = 1
                distance[ni] = distance[node] + 1
                queue.append(ni)

    ans = []
    for i in range(1, n + 1):
        if distance[i] == k:
            ans.append(i)
    if len(ans) == 0:
        return [-1]
    return ans

n, m, k, s = map(int, input().split())
edges = []
for i in range(m):
    u, v = map(int, input().split())
    edges.append([u, v])
result = bfs(n, edges, k, s)
print(*result)

// ─── 5 ───
Traceback (most recent call last):
  File "/box/script.py", line 31, in <module>
    n, m, k, s = map(int, input().split())
                          ~~~~~^^
EOFError: EOF when reading a line

Exited with error status 1