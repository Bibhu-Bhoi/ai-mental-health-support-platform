const path = require('path');
const mongoose = require(path.resolve(__dirname, '../server/node_modules/mongoose'));
const bcrypt = require(path.resolve(__dirname, '../server/node_modules/bcryptjs'));
require(path.resolve(__dirname, '../server/node_modules/dotenv')).config({ path: path.resolve(__dirname, '../server/.env') });

const User = require('../server/src/models/User');
const ChatMessage = require('../server/src/models/ChatMessage');
const MoodLog = require('../server/src/models/MoodLog');
const TestResult = require('../server/src/models/TestResult');
const JournalEntry = require('../server/src/models/JournalEntry');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('MongoDB Connection Error:', err.message);
        process.exit(1);
    }
};

const seedData = async () => {
    await connectDB();

    console.log('Clearing old data...');
    await User.deleteMany({});
    await ChatMessage.deleteMany({});
    await MoodLog.deleteMany({});
    await TestResult.deleteMany({});
    await JournalEntry.deleteMany({});

    console.log('Seeding Users...');
    const hashedPass = await bcrypt.hash('password123', 10);

    const [admin, counselor, student1, student2] = await User.create([
        {
            name: 'Admin User',
            email: 'admin@example.com',
            passwordHash: hashedPass,
            role: 'admin'
        },
        {
            name: 'Dr. Sarah Smith',
            email: 'counselor@example.com',
            passwordHash: hashedPass,
            role: 'counselor'
        },
        {
            name: 'John Doe',
            email: 'student@example.com',
            passwordHash: hashedPass,
            role: 'student',
            year: '3rd',
            department: 'CS'
        },
        {
            name: 'Jane Roe',
            email: 'jane@example.com',
            passwordHash: hashedPass,
            role: 'student',
            year: '1st',
            department: 'IT'
        }
    ]);

    console.log('Seeding Chat Messages for John...');
    await ChatMessage.create([
        { user: student1._id, sender: 'user', text: 'I am feeling very stressed about my finals.' },
        { user: student1._id, sender: 'bot', text: 'I understand finals can be tough. How is your sleep?', emotion: 'empathy', riskScore: 0 },
        { user: student1._id, sender: 'user', text: 'I am not sleeping well at all.' },
        { user: student1._id, sender: 'bot', text: 'Lack of sleep can make stress worse. Have you tried any relaxation techniques?', emotion: 'concern', riskScore: 0.1 }
    ]);

    console.log('Seeding Mood Logs for John...');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    await MoodLog.create([
        { user: student1._id, date: yesterday, dailyMoodScore: 40, dominantEmotion: 'anxiety' },
        { user: student1._id, date: today, dailyMoodScore: 30, dominantEmotion: 'sadness' }
    ]);

    console.log('Seeding Test Results for John...');
    await TestResult.create([
        {
            user: student1._id,
            testType: 'PHQ-9',
            score: 12,
            severity: 'moderate',
            rawAnswers: [1, 2, 1, 2, 2, 1, 1, 1, 1]
        }
    ]);

    console.log('Seed Data Inserted Successfully');
    process.exit(0);
};

seedData();
