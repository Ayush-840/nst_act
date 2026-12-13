def calculate_diagonal_sum(matrix):
    sum1=0
    for i in range(N):
        for j in range(N):
            if i==j or i+j==N-1:
                sum1 += matrix[i][j]
    return sum1