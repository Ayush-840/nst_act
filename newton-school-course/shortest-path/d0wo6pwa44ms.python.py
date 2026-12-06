from collections import defaultdict 
import heapq 

def shortestPath(n, target, edges):

    graph = defaultdict(list)
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))


    dist = [float('inf')]*n
    dist[0] = 0
    heap = [(0,1)]

    while heap:
        curr_weight, u = heapq.heappop(heap)

        if curr_weight > dist[u]:
            continue 


        for v, w in graph[u]:
            if dist[v] > dist[u] + w :
                dist[v] = dist[u] + w
                heapq.heappush(heap, (dist[v], v))

    if dist[target] == float('inf'):
        return -1
    return dist[target]