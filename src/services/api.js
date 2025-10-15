import { faker } from '@faker-js/faker';

// --- MOCK DATABASE & API ---
// This file simulates a backend API and database with multi-user support.

let users = [
    { id: 'user-1', email: 'user@fittrack.com', password: 'password123', name: 'Demo User' },
    { id: 'user-2', email: 'jane@fittrack.com', password: 'password123', name: 'Jane Doe' },
];
let workouts = [];

// Helper to get the main demo user for re-login simulation
export const getDemoUser = () => users[0];

const generateInitialWorkouts = () => {
    const workoutTypes = ['Strength Training', 'Cardio', 'Flexibility', 'HIIT'];
    const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Biceps', 'Triceps', 'Abs'];

    const createWorkout = (userId) => ({
        id: faker.string.uuid(),
        userId,
        date: faker.date.recent({ days: 30 }).toISOString().split('T')[0],
        type: faker.helpers.arrayElement(workoutTypes),
        name: faker.helpers.arrayElement(muscleGroups) + ' Workout',
        duration: faker.number.int({ min: 20, max: 90 }).toString(),
        calories: faker.number.int({ min: 150, max: 600 }).toString(),
        notes: faker.lorem.sentence(),
    });
    
    const user1Workouts = Array.from({ length: 15 }, () => createWorkout('user-1'));
    const user2Workouts = Array.from({ length: 10 }, () => createWorkout('user-2'));

    return [...user1Workouts, ...user2Workouts];
};

workouts = generateInitialWorkouts();

// --- AUTH FUNCTIONS ---
export const login = async (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        const fakeToken = faker.string.uuid();
        return { user: { id: user.id, name: user.name, email: user.email }, token: fakeToken };
    } else {
        throw new Error('Invalid credentials');
    }
};

export const signup = async (userData) => {
    const { name, email, password } = userData;
    if (users.some(u => u.email === email)) {
        throw new Error('User already exists');
    }
    const newUser = { id: faker.string.uuid(), name, email, password };
    users.push(newUser);
    const fakeToken = faker.string.uuid();
    return { user: { id: newUser.id, name: newUser.name, email: newUser.email }, token: fakeToken };
};

// --- WORKOUT FUNCTIONS ---
export const getWorkouts = async (userId) => {
    if (!userId) return [];
    const userWorkouts = workouts.filter(w => w.userId === userId);
    return [...userWorkouts].sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const addWorkout = async (userId, workoutData) => {
    if (!userId) throw new Error('Not authenticated');
    const newWorkout = { ...workoutData, id: faker.string.uuid(), userId };
    workouts.unshift(newWorkout);
    return newWorkout;
};

export const updateWorkout = async (userId, workoutId, updateData) => {
    if (!userId) throw new Error('Not authenticated');
    const workoutIndex = workouts.findIndex(w => w.id === workoutId);
    
    if (workoutIndex === -1) throw new Error('Workout not found');
    if (workouts[workoutIndex].userId !== userId) throw new Error('Unauthorized');

    const updatedWorkout = { ...workouts[workoutIndex], ...updateData };
    workouts[workoutIndex] = updatedWorkout;
    return updatedWorkout;
};

export const deleteWorkout = async (userId, workoutId) => {
    if (!userId) throw new Error('Not authenticated');
    const workoutIndex = workouts.findIndex(w => w.id === workoutId);

    if (workoutIndex === -1) throw new Error('Workout not found');
    if (workouts[workoutIndex].userId !== userId) throw new Error('Unauthorized');
    
    workouts.splice(workoutIndex, 1);
    return { success: true };
};

// --- DASHBOARD AGGREGATION FUNCTIONS ---
export const getWeeklyCaloriesSummary = async (userId) => {
    if (!userId) return [];
    const userWorkouts = workouts.filter(w => w.userId === userId);
    const summary = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 6; i >= 0; i--) {
        const day = new Date(today);
        day.setDate(day.getDate() - i);
        const dayString = day.toISOString().split('T')[0];
        
        const dayWorkouts = userWorkouts.filter(w => w.date === dayString);
        const totalCalories = dayWorkouts.reduce((sum, w) => sum + Number(w.calories || 0), 0);

        summary.push({
            name: day.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
            value: totalCalories,
        });
    }
    return summary;
};

export const getWorkoutCategorySummary = async (userId) => {
    if (!userId) return [];
    const userWorkouts = workouts.filter(w => w.userId === userId);
    
    const categoryColors = {
        'Strength Training': '#3b82f6',
        'Cardio': '#14b8a6',
        'Flexibility': '#a855f7',
        'HIIT': '#7e22ce',
        'Other': '#64748b',
    };

    const counts = userWorkouts.reduce((acc, workout) => {
        const type = workout.type || 'Other';
        acc[type] = (acc[type] || 0) + 1;
        return acc;
    }, {});

    const summary = Object.entries(counts).map(([name, value]) => ({
        name,
        value,
        fill: categoryColors[name] || categoryColors['Other'],
    }));

    return summary;
};
