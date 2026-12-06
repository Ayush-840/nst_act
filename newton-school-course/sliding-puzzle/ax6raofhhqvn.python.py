from collections import deque

class Solution:
    def slidingPuzzle(self, board):
        start = ''.join(str(x) for row in board for x in row)
        target = "123450"
        
        moves = {
            0: [1, 3],
            1: [0, 2, 4],
            2: [1, 5],
            3: [0, 4],
            4: [1, 3, 5],
            5: [2, 4]
        }

        q = deque([(start, 0)])
        visited = {start}

        while q:
            state, steps = q.popleft()
            if state == target:
                return steps

            zero = state.index('0')

            for nxt in moves[zero]:
                new_state = list(state)
                new_state[zero], new_state[nxt] = new_state[nxt], new_state[zero]
                new_state = ''.join(new_state)

                if new_state not in visited:
                    visited.add(new_state)
                    q.append((new_state, steps + 1))

        return -1