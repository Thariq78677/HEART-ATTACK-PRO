export const mockVitals = {
    heartRate: {
        current: 72,
        unit: 'BPM',
        status: 'Normal',
        trend: [68, 70, 75, 72, 71, 73, 72],
    },
    spo2: {
        current: 98,
        unit: '%',
        status: 'Excellent',
        trend: [97, 98, 98, 99, 98, 98, 98],
    },
    temperature: {
        current: 36.6,
        unit: '°C',
        status: 'Normal',
        trend: [36.5, 36.6, 36.7, 36.6, 36.5, 36.6, 36.6],
    },
    stress: {
        score: 24,
        status: 'Low',
    },
    sleep: {
        score: 85,
        status: 'Good',
    },
    risk: {
        score: 12,
        status: 'Low Risk',
        confidence: 94,
    }
};

export const recommendations = [
    { id: 1, title: 'Improve Sleep', description: 'Try to get 1 hour more of deep sleep tonight.', icon: 'moon' },
    { id: 2, title: 'Increase Activity', description: 'Your heart rate variability indicates you can handle more intense exercise.', icon: 'activity' },
    { id: 3, title: 'Consult Doctor', description: 'Schedule a routine checkup soon.', icon: 'user' },
];
