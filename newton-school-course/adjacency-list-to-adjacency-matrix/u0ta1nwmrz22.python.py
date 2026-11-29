// ─── 2 ───
def convertToAdjMatrix(n, adjList):
    matrix=[]
    for i in range(n):
        row=[0]*n
        matrix.append(row)
    for i in range(n):
        for j in adjList[i]:
            matrix[i][j] = 1
    return matrix

// ─── 6 ───
0 1 1 1
1 0 1 1
1 1 0 1
1 1 1 0