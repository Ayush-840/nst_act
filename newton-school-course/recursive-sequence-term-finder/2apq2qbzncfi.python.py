def find_nth_term(a, b, n):
    if n==1:
        return a
    if n==2:
        return b
    return 2*find_nth_term(a,b,n-1) + 3*find_nth_term(a, b,n-2)


    # return find_nth_term(a, b, n=3) + find_nth_term(a, b, n+1)

    # else:
    #     for i in range(3,n+1):
    #         c=2*a + 3*b
    #         a=b
    #         b=c
    #     print(c)
    # write your recursive solution here