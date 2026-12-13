# Your code here
n=int(input())
sum1=0
while n >0:
    s=n%10
    if s%2 != 0:
        sum1 +=s
    n=n//10
print(sum1)