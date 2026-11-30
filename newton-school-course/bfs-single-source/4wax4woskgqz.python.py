// ─── 2 ───

from collections import deque
def bfsOfGraph(n, edges, src):
    adj={}
    for i in range(n):
        adj[i]=[]
    for u,v in edges:
        adj[u].append(v)
        adj[v].append(u)
    ans=[]
    queue = deque()
    visited = [0]*(n+1)
    queue.append(src)
    visited[src]=1
    while queue:
        e=queue.popleft()
        ans.append(e)
        for node in adj[e]:
            if visited[node]==0:
                queue.append(node)
                visited[node]=1
    return ans

// ─── 12 ───
2 0 4 3 1