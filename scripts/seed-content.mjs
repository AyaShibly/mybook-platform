import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const books = [
  {
    title: 'Atomic Habits',
    description:
      'A practical framework for building good habits, breaking bad ones, and designing behavior change that lasts.',
    author: 'James Clear',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
    category: 'Self Development',
  },
  {
    title: 'The Alchemist',
    description:
      'A timeless novel about purpose, courage, and following the path that feels deeply your own.',
    author: 'Paulo Coelho',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
    category: 'Fiction',
  },
  {
    title: 'Deep Work',
    description:
      'A guide for producing high-value results in a distracted world through focused and meaningful work habits.',
    author: 'Cal Newport',
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
    category: 'Productivity',
  },
  {
    title: 'Sapiens',
    description:
      'An exploration of human history, from early cognition to modern civilizations and global systems.',
    author: 'Yuval Noah Harari',
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80',
    category: 'History',
  },
  {
    title: 'The Psychology of Money',
    description:
      'A clear perspective on behavior, decision-making, and why money success is more about mindset than math.',
    author: 'Morgan Housel',
    image:
      'https://images.unsplash.com/photo-1455885666463-9f5f9b1c1e2e?auto=format&fit=crop&w=900&q=80',
    category: 'Finance',
  },
  {
    title: 'The Silent Patient',
    description:
      'A psychological thriller centered around trauma, mystery, and the story behind a famous silence.',
    author: 'Alex Michaelides',
    image:
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
    category: 'Thriller',
  },
]

const blogs = [
  {
    title: 'How To Build A Consistent Reading Habit',
    slug: 'how-to-build-a-consistent-reading-habit',
    excerpt:
      'Simple techniques to read more regularly even with a busy schedule.',
    content:
      'Start with 10 minutes a day. Track progress weekly. Choose books that match your current goals, not random recommendations. Consistency grows faster when your reading sessions are small, predictable, and meaningful.',
    image:
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Picking The Right Book For Your Current Season',
    slug: 'picking-the-right-book-for-your-current-season',
    excerpt:
      'Match your reading to your energy, goals, and current challenges.',
    content:
      'Choose books based on your present context. If you need clarity, pick structured non-fiction. If you need rest, read reflective fiction. The right book at the right time has more impact than any bestseller list.',
    image:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'How To Take Better Notes While Reading',
    slug: 'how-to-take-better-notes-while-reading',
    excerpt:
      'Turn passive reading into active learning with a lightweight note system.',
    content:
      'Capture key ideas in your own words, then add one action point for each chapter. Keep your notes searchable and revisit them weekly. You remember far more when you connect ideas to decisions.',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
  },
]

const news = [
  {
    title: 'Independent Bookstores Report Strong Seasonal Growth',
    content:
      'New quarterly data shows independent bookstores seeing improved foot traffic and healthier customer retention in key urban markets.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Major Publishers Expand Digital-First Release Strategy',
    content:
      'Several publishers announced plans to increase digital-first releases, aiming to shorten time-to-market for new authors.',
    image:
      'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Reading Communities Continue To Grow Across Platforms',
    content:
      'Online and local reading communities show steady growth as social reading challenges and book discussions gain popularity.',
    image:
      'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1000&q=80',
  },
]

async function seedBooks() {
  let created = 0

  for (const book of books) {
    const exists = await prisma.book.findFirst({
      where: { title: book.title, author: book.author },
      select: { id: true },
    })

    if (!exists) {
      await prisma.book.create({ data: book })
      created += 1
    }
  }

  return created
}

async function seedBlogs() {
  let created = 0

  for (const blog of blogs) {
    const exists = await prisma.blog.findUnique({
      where: { slug: blog.slug },
      select: { id: true },
    })

    if (!exists) {
      await prisma.blog.create({ data: blog })
      created += 1
    }
  }

  return created
}

async function seedNews() {
  let created = 0

  for (const item of news) {
    const exists = await prisma.news.findFirst({
      where: { title: item.title },
      select: { id: true },
    })

    if (!exists) {
      await prisma.news.create({ data: item })
      created += 1
    }
  }

  return created
}

async function main() {
  console.log('[Seed] Starting content seed...')

  const createdBooks = await seedBooks()
  const createdBlogs = await seedBlogs()
  const createdNews = await seedNews()

  console.log(
    `[Seed] Done. Books: +${createdBooks}, Blogs: +${createdBlogs}, News: +${createdNews}`,
  )
}

main()
  .catch((error) => {
    console.error('[Seed] Failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
