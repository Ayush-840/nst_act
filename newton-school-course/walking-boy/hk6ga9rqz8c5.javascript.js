# Your code here
n = int(input())
a = list(map(int, input().split()))

points = [0] + a + [1440]
walks = 0

for i in range(len(points) - 1):
  gap = points[i + 1] - points[i]
  walks += gap // 120

print("YES" if walks >= 2 else "NO")