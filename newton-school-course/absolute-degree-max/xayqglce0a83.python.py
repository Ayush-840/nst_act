def maxAbsoluteDegreeDiff(n, edgeList):
    indegree = [0] * n
    outdegree = [0] * n
    for u, v in edgeList:
        outdegree[u] += 1
        indegree[v] += 1
    maximum = 0
    for i in range(n):
        diff = abs(indegree[i] - outdegree[i])
        if diff > maximum:
            maximum = diff
    return maximum