# Your code here

n =int(input())
a = int(input())
u , v = map(int,input().split())

def f(n):
    if n == 0 :
        return u 
    
    if n == 1:
        return v
    
    return f(n-1) - a*f(n-2)

print(f(n))