import heapq 
class Solution:
    def sum_of_top_k_elements(self, heap, k):
        # code h
        heap.sort()

        return sum(heap[:k])