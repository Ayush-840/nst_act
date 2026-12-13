// ─── 6 ───
static int[] GetPositions(int[] scores)
{
    int n = scores.Length;
    int[] positions = new int[n];

    for (int i = 0; i < n; i++)
    {
        int ahead = 0;
        for (int j = 0; j < n; j++)
        {
            if (scores[j] > scores[i])
            {
                ahead++;
            }
        }
        positions[i] = ahead + 1;
    }

    return positions;
}
    // ================================================================
    // CHALLENGE (read only, you do not need to change this)
    // ================================================================
    // This problem needs C# features that were not covered in the lectures.
    // Look them up in the official C# documentation:
    // https://learn.microsoft.com/dotnet/csharp/


// ─── 7 ───
5
50 80 50 95 20