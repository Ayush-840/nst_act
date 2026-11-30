// ─── 2 ───
def convertToAdjList(n, adjMat):
    graph = {}
    for i in range(n):
        graph[i] = []

    for i in range(n):
        for j in range(n):
            if adjMat[i][j] == 1:
                graph[i].append(j)      
    return graph

// ─── 3 ───
4 6
0 1
1 2
2 3
3 0
0 2
1 3