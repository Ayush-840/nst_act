# Your code here
def lgt(n):
    if n=="":
        return 0
    return 1+lgt(n[1:])
n=input()
print(lgt(n))