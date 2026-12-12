static bool IsColliding(int x1, int y1, int w1, int h1, int x2, int y2, int w2, int h2)
    {
        bool xOverlap = x1 < x2 + w2 && x1 + w1 > x2;
        bool yOverlap = y1 < y2 + h2 && y1 + h1 > y2;

    return xOverlap && yOverlap;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }