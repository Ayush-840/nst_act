static bool IsInside(int x, int z, int half)
    {
       return x >= -half && x <= half && z >= -half && z <= half;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }