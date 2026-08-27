import { connectDB, disconnectDB } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../modules/users/user.model.js';
import { Project } from '../modules/projects/project.model.js';
import { logger } from '../utils/logger.js';

async function seed() {
  await connectDB();

  logger.info('🌱 Seeding initial admin and sample projects...');

  // 1. Seed Admin User
  const existingAdmin = await User.findOne({ email: env.ADMIN_DEFAULT_EMAIL });
  if (existingAdmin) {
    logger.info(`ℹ️ Admin user already exists: ${env.ADMIN_DEFAULT_EMAIL}`);
  } else {
    const admin = new User({
      name: env.ADMIN_DEFAULT_NAME,
      email: env.ADMIN_DEFAULT_EMAIL,
      password: env.ADMIN_DEFAULT_PASSWORD,
      role: 'superadmin'
    });
    await admin.save();
    logger.info(`✅ Admin user created successfully: ${env.ADMIN_DEFAULT_EMAIL}`);
  }

  // 2. Seed Sample Projects if none exist
  const count = await Project.countDocuments({ isDeleted: false });
  if (count === 0) {
    const sampleProjects = [
      {
        title: 'Contemporary Acrylic L-Shape Modular Kitchen',
        city: 'Mumbai',
        bhkType: '3 BHK',
        budgetRange: '₹5L - ₹10L',
        category: 'modular-kitchen',
        beforeImageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
        afterImageUrl: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80',
        galleryImages: [
          'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
        ],
        clientName: 'Rajesh & Sneha Sharma',
        testimonialText: 'Spiritual Home Solutions delivered our dream kitchen in 38 days. The BWP Marine plywood and German soft-close fittings are top notch!',
        rating: 5,
        featured: true
      },
      {
        title: 'Floor-to-Ceiling Tinted Glass Sliding Wardrobe',
        city: 'Pune',
        bhkType: '2 BHK',
        budgetRange: '₹3L - ₹5L',
        category: 'wardrobes',
        beforeImageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
        afterImageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
        galleryImages: [
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
        ],
        clientName: 'Vikram Kulkarni',
        testimonialText: 'The space optimization is incredible. The anti-borer certified plywood gives us complete peace of mind.',
        rating: 5,
        featured: true
      },
      {
        title: 'Smart Sofa Cum Bed & Wall-Folding Study Pod',
        city: 'Bangalore',
        bhkType: '1 BHK',
        budgetRange: 'Under ₹5L',
        category: 'space-savers',
        beforeImageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
        afterImageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
        galleryImages: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
        ],
        clientName: 'Pooja Iyer',
        testimonialText: 'Transformed my 1 BHK into a dual-purpose workspace and lounge. Excellent craftsmanship!',
        rating: 5,
        featured: false
      }
    ];

    await Project.insertMany(sampleProjects);
    logger.info(`✅ Seeded ${sampleProjects.length} showcase case studies.`);
  }

  logger.info('🎉 Seeding completed.');
  await disconnectDB();
  process.exit(0);
}

seed().catch((err) => {
  logger.error('❌ Seeding failed:', err);
  process.exit(1);
});
