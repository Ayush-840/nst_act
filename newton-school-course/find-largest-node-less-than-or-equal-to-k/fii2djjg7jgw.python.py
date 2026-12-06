'''
class Node:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
'''
def findFloor(root, key):
    ans = None
    while root:
        if root.val == key:
            return root
        if key<root.val:
            root=root.left
        else:
            ans=root
            root=root.right
    return ans