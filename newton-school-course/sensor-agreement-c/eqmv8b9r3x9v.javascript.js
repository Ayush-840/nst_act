// ─── 10 ───
    static int CountMatches(int[] first, int[] second)
    {
        int match=0;
        for(int i=0;i< first.Length;i++){
            if(first[i]==second[i]){
                match++;
            }
        }
        return match;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // first.Length gives how many items the array has.
    // first[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9


// ─── 15 ───
3