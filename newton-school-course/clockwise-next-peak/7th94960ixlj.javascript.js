n = int(input())
a = list(map(int, input().split()))

ans = [0] * n
stack = []
for i in range(2 * n):
  idx = i % n
  while stack and a[stack[-1]] < a[idx]:
    prev = stack.pop()
    ans[prev] = (idx - prev) % n
  if i < n:
    stack.append(idx)
print(*ans)