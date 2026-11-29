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

// ─── 6 ───
1 2 3
0 2 3
0 1 3
0 1 2