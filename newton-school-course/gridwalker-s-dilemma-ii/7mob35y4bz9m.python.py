# Your code here
x,y,a,b=map(int,input().split())
def f(x,y):
    if x <= 0:
        return 1
    if y <= 0:
        return 1
    return a*f(x-1,y) + b*f(x,y-1)
print(f(x,y))