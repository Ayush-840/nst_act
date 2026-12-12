// ─── 2 ───
def to_binary(N) -> str:
    #write your recursive code here
    if N==0:
        return "0"
    if N==1:
        return "1"
    return to_binary(N//2)+str(N%2)

// ─── 3 ───
7