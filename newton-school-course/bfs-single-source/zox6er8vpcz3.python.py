from collections import deque

def bfsOfGraph(n, edges, src):
    adj={}
    for i in range(n):
        adj[i]=[]
    for u,v in edges:
        adj[u].append(v)
        adj[v].append(u)
    que=deque()
    visit=[0]*(n+1)
    ans=[]

    que.append(src)
    visit[src] = 1

    while que:
        node = que.popleft()
        ans.append(node)
        for nbr in adj[node]:
            if visit[nbr] == 0:
                visit[nbr] = 1
                que.append(nbr)

    return ans