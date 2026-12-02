def maxBook(W, weights):
    weights.sort()
    total = 0
    cnt = 0
    for x in weights:
        if total + x <= W:
            total += x
            cnt += 1
    return cnt