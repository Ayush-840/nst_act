// ─── 2 ───
static int GetPoints(int[] steps)
    {
        int score=0;
        foreach(int step in steps){
            if(step==0){
                score -=1;
            }else if(step==1){
                score += 100;
                break;
            }else if(step==2){
                score -=50;
                break;
            }
        }
        return score;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // steps.Length gives how many items the array has.
    // steps[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9
    //
    // Stopping a loop early
    // Inside a loop, "break" stops the loop straight away.

// ─── 7 ───
97