// ─── 5 ───
    static string GetStatus(int percent)
    {
        if(percent <= 20){
            return "Low" ;
        }else if (percent >= 80){
            return "Full" ;
        }else{
            return "Medium" ;
        }
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Text values
    // "static string" methods give back text written in double quotes.
    // Example: return "Hello";


// ─── 12 ───
Low