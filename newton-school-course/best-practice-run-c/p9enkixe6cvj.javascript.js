// ─── 17 ───
    static int BestRun(int[] results)
    {
        int ind = 0;
        for(int i=1; i<results.Length; i++){
            if(results[i]>results[ind]){
                ind = i;
            }
        }
        return ind+1;
    }

    static int TotalResult(int[] results)
    {
        int total =0;
        for(int i=0;i<results.Length;i++){
            total = total + results[i];
        }
        return total;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Working with arrays
    // results.Length gives how many items the array has.
    // results[0] is the first item, results[results.Length - 1] is the last.
    //
    // Example:
    // int[] marks = { 4, 9, 2 };
    // int count = marks.Length;   // 3
    // int first = marks[0];       // 4


// ─── 25 ───
Best: 3
Total: 16