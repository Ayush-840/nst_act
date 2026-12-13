// ─── 14 ───
static int SecondFastest(int[] laps)
{
    int min1 = int.MaxValue;
    int min2 = int.MaxValue;
    foreach (int lap in laps)
    {
        if (lap < min1)
        {
            min2 = min1;
            min1 = lap;
        }
        else if (lap > min1 && lap < min2)
        {
            min2 = lap;
        }
    }
    return min2 == int.MaxValue ? -1 : min2;
}

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // laps.Length gives how many items the array has.
    // laps[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9
    //
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }

// ─── 15 ───
5
52 48 50 48 61