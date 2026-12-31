const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const { slugify } = require('./utils/validators');
const coursesPart1 = require('./seedData/coursesPart1');
const coursesPart2 = require('./seedData/coursesPart2');
const extrasPart1 = require('./seedData/extrasPart1');
const extrasPart2 = require('./seedData/extrasPart2');

dotenv.config();

const ALL_EXTRAS = { ...extrasPart1, ...extrasPart2 };
const CS_SEED_COURSES = [...coursesPart1, ...coursesPart2].map((course) => {
  const extra = ALL_EXTRAS[course.title];
  if (!extra) {
    throw new Error(`Missing enrichment data for course: "${course.title}"`);
  }
  if (!Array.isArray(extra.lessonExtras) || extra.lessonExtras.length !== course.lessons.length) {
    throw new Error(
      `Lesson extras count mismatch for "${course.title}": expected ${course.lessons.length}, got ${
        extra.lessonExtras ? extra.lessonExtras.length : 0
      }`
    );
  }
  if (!Array.isArray(extra.quiz) || extra.quiz.length !== 5) {
    throw new Error(
      `Quiz count mismatch for "${course.title}": expected 5, got ${extra.quiz ? extra.quiz.length : 0}`
    );
  }

  const enrichedLessons = course.lessons.map((lesson, idx) => {
    const lx = extra.lessonExtras[idx];
    if (
      !lx ||
      !lx.check ||
      !lx.check.question ||
      !Array.isArray(lx.check.options) ||
      lx.check.options.length < 2
    ) {
      throw new Error(`Missing or invalid Knowledge Check on "${course.title}" lesson ${idx + 1}`);
    }
    const mergedContent = lx.deepDive
      ? `${lesson.content.trim()}\n\n${lx.deepDive.trim()}`
      : lesson.content;
    return {
      ...lesson,
      content: mergedContent,
      check: {
        question: lx.check.question,
        options: lx.check.options,
        correctIndex: lx.check.correctIndex,
        explanation: lx.check.explanation || '',
      },
    };
  });

  return {
    ...course,
    lessons: enrichedLessons,
    quiz: extra.quiz,
  };
});

async function runSeed() {
  const mongoUri =
    process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ease-learn';
  const dbName = process.env.DB_NAME || 'ease-learn';
  await mongoose.connect(mongoUri, { dbName });
  console.log(`Connected to MongoDB for seeding (db: ${dbName})`);

  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = (process.env.ADMIN_NAME || 'Ease-Learn Admin').trim();

  if (adminEmail && adminPassword) {
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        bio: 'Platform administrator',
      });
      console.log(`Created admin user from env: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }
  } else {
    console.log(
      'Skipping admin seed (set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env to seed an admin account).'
    );
  }

  let totalLessons = 0;
  let totalChecks = 0;
  let totalQuizQuestions = 0;
  for (const data of CS_SEED_COURSES) {
    const slug = slugify(data.title);
    const existing = await Course.findOne({ slug });

    // Preserve existing lesson & quiz _id values so learners' saved progress never breaks on re-seed
    const existingLessonIdsByTitle = new Map(
      (existing?.lessons || []).map((l) => [l.title.trim().toLowerCase(), l._id])
    );
    const existingQuizIdsByQuestion = new Map(
      (existing?.quiz || []).map((q) => [q.question.trim().toLowerCase(), q._id])
    );

    const lessonsWithStableIds = data.lessons.map((lesson, idx) => {
      const matchedId =
        existingLessonIdsByTitle.get(lesson.title.trim().toLowerCase()) ||
        (existing?.lessons?.[idx] ? existing.lessons[idx]._id : undefined);
      return matchedId ? { ...lesson, _id: matchedId } : lesson;
    });

    const quizWithStableIds = data.quiz.map((q) => {
      const matchedId = existingQuizIdsByQuestion.get(q.question.trim().toLowerCase());
      return matchedId ? { ...q, _id: matchedId } : q;
    });

    await Course.findOneAndUpdate(
      { slug },
      {
        $set: {
          ...data,
          lessons: lessonsWithStableIds,
          quiz: quizWithStableIds,
          slug,
          isPublished: true,
          isArchived: false,
          archivedAt: null,
          passingScore: 70,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    totalLessons += data.lessons.length;
    totalChecks += data.lessons.filter((l) => l.check && l.check.question).length;
    totalQuizQuestions += data.quiz.length;
    console.log(
      `Synced course: [${data.level}] ${data.title} (${data.lessons.length} lessons, ${data.lessons.length} checks, ${data.quiz.length} quiz Qs)`
    );
  }

  console.log(
    `\nSeed complete! Synced ${CS_SEED_COURSES.length} CS courses (${totalLessons} detailed lessons, ${totalChecks} knowledge checks, ${totalQuizQuestions} quiz questions).`
  );
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
