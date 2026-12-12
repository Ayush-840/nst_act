// ─── 2 ───
t = int(input())
for _ in range(t):
  n = int(input())
  s = input()

  valid = []
  for a in range(1, n + 1):
    if n % a != 0:
      continue
    b = n // a
    has_winning_col = False
    for c in range(b):
      col_all_x = True
      for r in range(a):
        if s[r * b + c] != "X":
          col_all_x = False
          break
      if col_all_x:
        has_winning_col = True
        break

    if has_winning_col:
      valid.append(f"{a}x{b}")
  if not valid:
    print(0)
  else:
    print(len(valid), *valid)

// ─── 3 ───
1
12
XOXOXXOXOXXX