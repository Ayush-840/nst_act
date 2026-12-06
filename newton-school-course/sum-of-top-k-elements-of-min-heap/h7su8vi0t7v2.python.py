// ─── 5 ───
class Solution:
    def sum_of_top_k_elements(self, heap, k):
        heap.sort()
        return sum(heap[:k])
        # code here

// ─── 9 ───
8
4