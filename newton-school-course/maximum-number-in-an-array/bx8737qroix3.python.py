def maxArray(nums):
    return maxi(0)

def maxi(i):
    if i ==len(nums)-1:
        return nums[i]
    return max(nums[i],maxi(i+1))