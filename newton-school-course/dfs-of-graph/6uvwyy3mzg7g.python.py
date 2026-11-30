// ─── 5 ───
import sys
sys.setrecursionlimit(200000)
def dfsOfGraph(n, edges):
    adj={}
    for i in range(n):
        adj[i]=[]
    for u,v in edges:
        adj[u].append(v)
        adj[v].append(u)
    ans=[]
    visited=[0]* (n)
    def dfs(node):
        visited[node]=1
        ans.append(node)
        for ni in adj[node]:
            if visited[ni]==0:
                dfs(ni)
                
    dfs(0)
    for i in range(n):
        if visited[i] == 0:
            dfs(i)
    return ans
        

// ─── 10 ───
0 2 4 3 1