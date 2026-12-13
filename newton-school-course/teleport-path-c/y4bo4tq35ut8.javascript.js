// ─── 10 ───
static int MinTeleports(int[] positions, int maxDist)
{
    int jumps = 0;
    int current = 0;

    while (current < positions.Length - 1)
    {
        int next = current;

        while (next + 1 < positions.Length && positions[next + 1] - positions[current] <= maxDist)
        {
            next++;
        }

        if (next == current)
        {
            return -1;
        }

        current = next;
        jumps++;
    }

    return jumps;
}

    // ================================================================
    // CHALLENGE (read only, you do not need to change this)
    // ================================================================
    // This problem needs C# features that were not covered in the lectures.
    // Look them up in the official C# documentation:
    // https://learn.microsoft.com/dotnet/csharp/

// ─── 11 ───
5 5
0 3 5 9 12