def sumArray(nums,i=0):
    if i== len(nums):
        return 0
    return nums[i] + sumArray(nums,i+1)
    #write your recursive code below