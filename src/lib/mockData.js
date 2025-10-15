import { faker } from '@faker-js/faker';

export const weeklyCaloriesData = [
  { name: '17th', value: 10500 },
  { name: '18th', value: 0 },
  { name: '19th', value: 0 },
  { name: '20th', value: 0 },
  { name: '21st', value: 0 },
  { name: '22nd', value: 0 },
  { name: '23rd', value: 13500 },
];

export const workoutCategoriesData = [
  { name: 'ABS', value: 20, fill: '#14b8a6' },
  { name: 'Back', value: 15, fill: '#3b82f6' },
  { name: 'Legs', value: 40, fill: '#a855f7' },
  { name: 'Shoulder', value: 25, fill: '#7e22ce' },
];

const workoutTypes = ['Strength Training', 'Cardio', 'Flexibility', 'HIIT'];
const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Biceps', 'Triceps', 'Abs'];

export const todaysWorkouts = Array.from({ length: 4 }, () => ({
  id: faker.string.uuid(),
  name: faker.helpers.arrayElement(muscleGroups) + ' Day',
  type: faker.helpers.arrayElement(workoutTypes),
  duration: faker.number.int({ min: 20, max: 90 }),
  calories: faker.number.int({ min: 150, max: 600 }),
}));

export const tutorialsData = [
    {
        id: faker.string.uuid(),
        title: 'Full Body HIIT',
        duration: '15 min',
        thumbnail: 'https://i.ibb.co/3sLpr2v/tutorial1.png',
        category: 'HIIT'
    },
    {
        id: faker.string.uuid(),
        title: 'Advanced Strength Training',
        duration: '45 min',
        thumbnail: 'https://i.ibb.co/bX1sV2s/tutorial2.png',
        category: 'Strength'
    },
    {
        id: faker.string.uuid(),
        title: 'Yoga for Flexibility',
        duration: '30 min',
        thumbnail: 'https://i.ibb.co/Y0TjSj1/tutorial3.png',
        category: 'Flexibility'
    },
    {
        id: faker.string.uuid(),
        title: 'Intense Core Workout',
        duration: '20 min',
        thumbnail: 'https://i.ibb.co/G0B2C5q/tutorial4.png',
        category: 'Abs'
    },
     {
        id: faker.string.uuid(),
        title: 'Morning Cardio Boost',
        duration: '25 min',
        thumbnail: 'https://i.ibb.co/jWdKx0c/tutorial5.png',
        category: 'Cardio'
    },
    {
        id: faker.string.uuid(),
        title: 'Leg Day Annihilation',
        duration: '60 min',
        thumbnail: 'https://i.ibb.co/dKq1Vz0/tutorial6.png',
        category: 'Strength'
    }
];

export const blogsData = Array.from({ length: 6 }, () => ({
    id: faker.string.uuid(),
    title: faker.lorem.sentence({ min: 5, max: 8 }),
    category: faker.helpers.arrayElement(['Nutrition', 'Training Tips', 'Mindset', 'Recovery']),
    author: faker.person.fullName(),
    date: faker.date.recent({ days: 60 }).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    excerpt: faker.lorem.paragraph(2),
    imageUrl: `https://picsum.photos/seed/${faker.string.alphanumeric(10)}/400/250`,
}));
