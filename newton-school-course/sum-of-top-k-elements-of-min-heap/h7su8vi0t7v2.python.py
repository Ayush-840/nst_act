import heapq

class Solution:
    def sum_of_top_k_elements(self, heap, k):
        # code here
        heapq.heapify(heap)
        total = 0 
        for _ in range(k):
            total += heapq.heappop(heap)
        return total