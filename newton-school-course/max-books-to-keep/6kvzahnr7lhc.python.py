def maxBook(W, weights):    

    weights.sort()

    sm = 0 

    for i in weights:
        if i <= W:
            W -= i
            sm += 1
        else :
            break 

    return sm