function solution(D) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const result = {};
    const dayValues = Array(7).fill(null);

    // Step 1: Aggregate values by weekday
    for (const [dateStr, value] of Object.entries(D)) {
        const dayIndex = (new Date(dateStr).getDay() + 6) % 7; // getDay() => 0=Sun, adjust so 0=Mon
        if (dayValues[dayIndex] === null) {
            dayValues[dayIndex] = value;
        } else {
            dayValues[dayIndex] += value;
        }
    }

    // Step 2: Fill missing days with mean of prev and next
    for (let i = 0; i < 7; i++) {
        if (dayValues[i] === null) {
            let prevIdx = (i - 1 + 7) % 7;
            let nextIdx = (i + 1) % 7;

            // Find nearest previous value
            while (dayValues[prevIdx] === null) {
                prevIdx = (prevIdx - 1 + 7) % 7;
            }
            // Find nearest next value
            while (dayValues[nextIdx] === null) {
                nextIdx = (nextIdx + 1) % 7;
            }

            dayValues[i] = Math.floor((dayValues[prevIdx] + dayValues[nextIdx]) / 2);
        }
    }

    // Step 3: Create output dictionary
    for (let i = 0; i < 7; i++) {
        result[days[i]] = dayValues[i];
    }

    return result;
}

// Example 1
console.log(solution({
    '2020-01-01': 4, '2020-01-02': 4, '2020-01-03': 6,
    '2020-01-04': 8, '2020-01-05': 2, '2020-01-06': -6,
    '2020-01-07': 2, '2020-01-08': -2
}));

// Example 2 (missing Thu & Fri)
console.log(solution({
    '2020-01-01': 6, '2020-01-04': 12,
    '2020-01-05': 14, '2020-01-06': 2, '2020-01-07': 4
}));
