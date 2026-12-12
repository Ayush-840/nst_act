// ─── 2 ───
def is_palindrome(s):
    if s=="":
        return True
    if s[0]==s[-1] and is_palindrome(s[1:len(s)-1]):
        return True
    else:
        return False
    # return is_palindrome(s[1:len(s)-1])
    ## your code here

// ─── 3 ───
2
ab
aba