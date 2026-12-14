// ─── 2 ───
class Solution
{
    public static int CountMoles(int T, int gap, int dec, int min)
    {
        int count = 0;   // how many moles have popped up so far
        int time = 0;    // the first mole pops up at time 0

        // write your code here
        int currentGap = gap;
        while (time < T)
        {
            count++;
            currentGap = Math.Max(min, currentGap - dec);
            time += currentGap;
        }

        return count;
    }

    public static int[] GetMoleTimes(int T, int gap, int dec, int min)
    {
        int total = CountMoles(T, gap, dec, min);   // how many moles there will be
        int[] times = new int[total];               // one slot for each mole's time, all 0 at first

        // write your code here
        int time = 0;
        int currentGap = gap;
        int index = 0;

        while (time < T && index < total)
        {
            times[index] = time;
            index++;
            currentGap = Math.Max(min, currentGap - dec);
            time += currentGap;
        }
        // times[0]=0;
        // times[1]=1400;
        // times[2]=2700;
        // times[3]=3900;
        return times;
    }

    // "public static"
    //    Every method header above already has "public static" written for you.
    //    It lets the hidden Program class call the method directly. Leave it as it is.
}

// ─── 5 ───
4
0 1400 2700 3900