class Solution:
    def countSmallerThanPivot(self, arr, pivot):
        # code here
        count = 0 

        for i in arr :
            if i < pivot:
                count += 1

        return count