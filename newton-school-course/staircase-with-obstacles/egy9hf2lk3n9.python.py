# Your code here
n,m=map(int,input().split())
brkn =list(map(int,input().split()))
step=0

def stair(n,brkn,step):
    if step > n:
        return 0
    if step in brkn:
        return 0
    if step == n:
        return 1
    return stair(n,brkn,step+1) + stair(n,brkn,step +2)

print(stair(n,brkn,step))