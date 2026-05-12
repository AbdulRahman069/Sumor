import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  await prisma.user.upsert({
    where: { email: 'admin@sumorphotography.com' },
    update: {},
    create: { email: 'admin@sumorphotography.com', password: hashedPassword, role: 'admin' },
  });
  console.log('Admin created: admin@sumorphotography.com / admin123');

  // Hero Slides
  const heroSlides = [
    {
      mediaUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=90',
      mediaType: 'image',
      headline: 'Clothing & Fashion',
      subline: 'Elevating Tamil Nadu\'s finest apparel brands',
      order: 1,
    },
    {
      mediaUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=1920&q=90',
      mediaType: 'image',
      headline: 'Luxury Fragrances',
      subline: 'Bottling desire through the lens',
      order: 2,
    },
    {
      mediaUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=90',
      mediaType: 'image',
      headline: 'Food & Beverage',
      subline: 'Making every dish an irresistible story',
      order: 3,
    },
    {
      mediaUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=90',
      mediaType: 'image',
      headline: 'Corporate Events',
      subline: 'Documenting milestones that matter',
      order: 4,
    },
  ];
  for (const slide of heroSlides) {
    await prisma.heroSlide.create({ data: slide });
  }
  console.log('Hero slides seeded');

  // Services (B2B focused, no pricing)
  const services = [
    {
      title: 'Brand & Product Photography',
      description: 'High-impact product imagery engineered for e-commerce, print, and digital campaigns. We translate your product\'s essence into visuals that stop the scroll and convert browsers into buyers. Every frame is art-directed with your brand DNA in mind.',
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
      order: 1,
    },
    {
      title: 'Fashion & Apparel Shoots',
      description: 'From lookbooks to campaign launches, we produce editorial-grade fashion photography for Chennai\'s leading clothing labels. Our team handles full production — styling, location scouting, and post-processing — so your collection gets the runway treatment it deserves.',
      images: ['https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80'],
      order: 2,
    },
    {
      title: 'Food & Beverage Photography',
      description: 'We make flavours visible. Whether it\'s a premium restaurant menu, a packaged goods campaign, or a quick-service brand, our food styling and photography team creates appetite-inducing imagery that drives orders and builds brand appetite.',
      images: ['https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80'],
      order: 3,
    },
    {
      title: 'Corporate & Event Coverage',
      description: 'Conferences, product launches, brand activations, and corporate milestones captured with journalistic precision. We deliver a complete visual record — candids, formals, and environment shots — ready for press, social, and internal comms.',
      images: ['https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'],
      order: 4,
    },
    {
      title: 'Fragrance & Luxury Goods',
      description: 'Luxury demands a different kind of attention. We craft atmospheric, cinematic imagery for perfume, jewellery, and premium lifestyle brands — marrying technical precision with a painterly aesthetic that commands premium shelf presence.',
      images: ['https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80'],
      order: 5,
    },
    {
      title: 'Video Production',
      description: 'Full-service video production for brand films, product reels, social content, and commercial advertisements. From scriptwriting to final grade, we produce cinematic video that tells your brand story in motion.',
      images: ['https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80'],
      order: 6,
    },
  ];
  for (const s of services) {
    await prisma.service.create({ data: s });
  }
  console.log('Services seeded');

  // Portfolio items — real B2B brand categories
  const portfolioItems = [
    // Clothing
    {
      brand: 'Raymond',
      category: 'clothing',
      description: 'Seasonal lookbook for Raymond\'s premium suiting collection — shot across heritage locations in Chennai.',
      images: [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
        'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=800&q=80',
        'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80',
      ],
      featured: true,
      order: 1,
    },
    {
      brand: 'Fabindia',
      category: 'clothing',
      description: 'E-commerce catalogue photography for Fabindia\'s ethnic wear line — 200+ SKUs delivered in 3 days.',
      images: [
        'https://images.unsplash.com/photo-1594938298603-c8148c4b4049?w=800&q=80',
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
        'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800&q=80',
      ],
      featured: true,
      order: 2,
    },
    {
      brand: 'W for Woman',
      category: 'clothing',
      description: 'Campaign shoot for the Summer 2024 collection across Marina Beach and Elliot\'s Beach.',
      images: [
        'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
      ],
      featured: false,
      order: 3,
    },
    // Perfume / Luxury
    {
      brand: 'Forest Essentials',
      category: 'perfume',
      description: 'Luxury beauty campaign — dark studio still life photography with handcrafted Ayurvedic fragrance line.',
      images: [
        'https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80',
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80',
        'https://images.unsplash.com/photo-1600612253971-1e58f7e921ca?w=800&q=80',
      ],
      featured: true,
      order: 4,
    },
    {
      brand: 'Kama Ayurveda',
      category: 'perfume',
      description: 'Product photography and brand film for Kama Ayurveda\'s premium Oudh fragrance collection.',
      images: [
        'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800&q=80',
        'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=800&q=80',
        'https://images.unsplash.com/photo-1583303739768-4b4b7e44e8e5?w=800&q=80',
      ],
      featured: false,
      order: 5,
    },
    // Food
    {
      brand: 'ITC Hotels',
      category: 'food',
      description: 'Fine dining menu photography and ambience shots for ITC Grand Chola\'s award-winning restaurants.',
      images: [
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
        'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80',
      ],
      featured: true,
      order: 6,
    },
    {
      brand: 'Aachi Masala',
      category: 'food',
      description: 'Complete packaging and catalogue photography for Aachi\'s 40-product spice range relaunch.',
      images: [
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80',
        'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80',
        'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80',
      ],
      featured: false,
      order: 7,
    },
    {
      brand: 'Amul',
      category: 'food',
      description: 'Seasonal campaign imagery for Amul\'s South India regional marketing — dairy, ice cream, and beverage lines.',
      images: [
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
        'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80',
      ],
      featured: false,
      order: 8,
    },
    // Events
    {
      brand: 'CII Southern Region',
      category: 'events',
      description: 'Full-day coverage of the CII Annual Summit — 500+ delegates, keynotes, panel discussions, and networking.',
      images: [
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
        'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
      ],
      featured: true,
      order: 9,
    },
    {
      brand: 'Chennai Super Kings',
      category: 'events',
      description: 'Official brand partnership photography — team portraits, fan engagement activations, and sponsor wall shoots.',
      images: [
        'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
        'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&q=80',
        'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80',
      ],
      featured: true,
      order: 10,
    },
    // Other / Commercial
    {
      brand: 'TVS Motor',
      category: 'commercial',
      description: 'Automotive launch photography for TVS Ronin — studio stills and outdoor location shots for national campaign.',
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80',
      ],
      featured: true,
      order: 11,
    },
    {
      brand: 'Titan Company',
      category: 'commercial',
      description: 'Watch and jewellery campaign photography for Titan\'s Diwali 2024 collection — dark luxury aesthetic.',
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
        'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80',
        'https://images.unsplash.com/photo-1615655406736-b37c4fabf923?w=800&q=80',
      ],
      featured: false,
      order: 12,
    },
  ];
  for (const item of portfolioItems) {
    await prisma.portfolioItem.create({ data: item });
  }
  console.log('Portfolio items seeded');

  // Reviews
  const reviews = [
    {
      name: 'Rajesh Krishnamurthy',
      company: 'Raymond India — Marketing Director',
      rating: 5,
      review: 'Sumor delivered our seasonal lookbook ahead of schedule and beyond brief. The team\'s understanding of fabric texture and light is genuinely exceptional. Our sell-through numbers jumped 34% that quarter.',
      featured: true,
    },
    {
      name: 'Priya Venkataraman',
      company: 'ITC Grand Chola — F&B Director',
      rating: 5,
      review: 'We\'ve worked with studios across Mumbai and Delhi. None match Sumor\'s ability to translate a dish into desire. Their food styling team is the best in South India, full stop.',
      featured: true,
    },
    {
      name: 'Arjun Nair',
      company: 'Forest Essentials — Brand Head',
      rating: 5,
      review: 'The fragrance campaign visuals Sumor produced became our highest-performing digital assets ever. They understood the brand\'s Ayurvedic soul immediately and translated it beautifully.',
      featured: true,
    },
    {
      name: 'Sunita Ramachandran',
      company: 'CII Southern Region — Events Manager',
      rating: 5,
      review: 'Flawless execution across a 10-hour summit. Every delegate, every keynote, every spontaneous moment — captured professionally. Sumor is our exclusive event photography partner now.',
      featured: false,
    },
    {
      name: 'Karthik Selvam',
      company: 'TVS Motor Company — Brand Communications',
      rating: 5,
      review: 'The Ronin launch imagery set a new benchmark for our automotive campaigns. Sumor\'s outdoor shoots in challenging light conditions produced hero shots that made it to national billboards.',
      featured: false,
    },
  ];
  for (const r of reviews) {
    await prisma.review.create({ data: r });
  }
  console.log('Reviews seeded');

  // Homepage content
  await prisma.homepageContent.upsert({
    where: { id: 'main' },
    update: {},
    create: {
      id: 'main',
      heroTitle: "Chennai's Premier B2B Photography Studio",
      heroSubtitle: "We craft visual narratives for India's most ambitious brands",
      tagline: "From concept to lens — we make your brand unforgettable",
      featuredIds: [],
    },
  });
  console.log('Homepage content seeded');
}

main().catch(console.error).finally(() => prisma.$disconnect());
