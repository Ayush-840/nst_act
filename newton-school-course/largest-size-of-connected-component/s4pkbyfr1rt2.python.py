// ─── 2 ───
# Your code here
import sys
sys.setrecursionlimit(200005)
def dfsOfGraph(n, edges):
    adj={}
    for i in range(1,n+1):
        adj[i]=[]
    for u,v in edges:
        adj[u].append(v)
        adj[v].append(u)
    ans=[]
    maxi=0
    visited=[0]* (n+1)
    def dfs(node):
        visited[node]=1
        ans.append(node)
        for ni in adj[node]:
            if visited[ni]==0:
                dfs(ni)
                
    # dfs(0)
    for i in range(1,n+1):
        if visited[i] == 0:
            dfs(i)

            if len(ans)>maxi:
                maxi=len(ans)
            ans=[]
    
    return maxi
# print(dfsOfGraph(n, edges))
t=int(input())
for _ in range(t):
    n,m=map(int,input().split())
    edges=[]
    for _ in range(m):
        u,v=map(int,input().split())
        edges.append([u,v])
    print(dfsOfGraph(n, edges))

// ─── 3 ───
1
6 3
1 2
3 4
5 6