// ─── 29 ───
    static int LongestStreak(int[] shots)
    {
        int cntMax=0;
        int ans = 0;
        for(int i=0; i< shots.Length; i++){
            if(shots[i]==0){
                if(ans > cntMax){
                    cntMax = ans;
                }
                ans=0;

            }else{
                ans +=1;
            }
        }
        if(ans > cntMax){
            cntMax = ans;
        }
    return cntMax;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // shots.Length gives how many items the array has.
    // shots[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9


// ─── 36 ───
3