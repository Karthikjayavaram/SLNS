const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/slns';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'slnsAdmin2026!';

const initialServices = [
  {
    title: 'Royal Wedding Decoration',
    description: 'Create a magical setting for your special day with our signature royal wedding stage decoration, elegant mandaps, premium floral gates, and fairy-tale aisle runners.',
    category: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 75000,
    features: [
      'Exquisite Grand Stage Backdrop Design',
      'Fresh Premium Floral Mandap/Altar Setup',
      'Designer Varmala & Entrance Floral Archways',
      'Custom Ambient Up-lighting & Chandeliers',
      'Pathway Carpets & Decorated Guest Seating'
    ]
  },
  {
    title: 'Enchanted Floral Stage Decor',
    description: 'Transform any banquet hall stage into a breathtaking garden sanctuary featuring custom pastel backdrops, high-density floral walls, and romantic light installations.',
    category: 'Stage',
    imageUrl: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 35000,
    features: [
      'Premium Silk & Fresh Floral Wall Backdrop',
      'Elegantly Upholstered Love Seats / Royal Sofa',
      'Draped Sheer Fabrics & Warm Led Accent Lights',
      'Pedestals with Overflowing Floral Urns',
      'Complete Stage Floor Carpeting & Stair Dressing'
    ]
  },
  {
    title: 'Magical Themed Birthday Parties',
    description: 'Bring your child’s dreams to life with immersive themed birthday setups, complete with balloon arches, character cutouts, personalized welcome boards, and photo booths.',
    category: 'Birthday',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 15000,
    features: [
      'Custom Themed Flex/Vinyl Backdrop',
      'Grand Organic Balloon Arch & Balloon Pillars',
      'Personalized Acrylic Welcome Signage',
      'Cake Table Styling with Props and Cake Stands',
      'Fun Interactive Photo Frame Cutouts'
    ]
  },
  {
    title: 'Grand Engagement & Ring Ceremonies',
    description: 'Elegant draping, classy ring-placing stages, and customized photo-friendly setups perfect for sharing your joy with friends and family.',
    category: 'Engagement',
    imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 25000,
    features: [
      'Modern Ring Exchange Stage Backdrop',
      'Luxury Velvet / Satin Fabric Draping',
      'Floral Accent Ring Stand and Centerpieces',
      'Soft Warm String Lights & Spotlights',
      'Elegantly Styled Initial Monograms (e.g. A & S)'
    ]
  },
  {
    title: 'Whimsical Balloon & Canopy Decor',
    description: 'Fun and vibrant balloon arrangements, organic garlands, and ceiling canopies that bring energy and festivity to small halls, baby showers, or home celebrations.',
    category: 'Balloon',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 8000,
    features: [
      'Chrome & Pastel Organic Balloon Garlands',
      'Cake Table Helium Clusters and Floor Bunches',
      'Fabric Canopy Ceiling Draping',
      'Happy Birthday / Celebration Neon Sign Usage',
      'On-site inflation, assembly and cleanup'
    ]
  },
  {
    title: 'Classic Traditional Festival Theme',
    description: 'Bring a sacred, traditional feel to your house warming ceremonies, baby showers, or traditional festivals with marigold strings, banana leaves, brass lamps, and rangoli.',
    category: 'Theme',
    imageUrl: 'https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&q=80&w=1200',
    startingPrice: 12000,
    features: [
      'Fresh Marigold (Genda Phool) & Mango Leaf Torans',
      'Traditional Brass Samayee/Diyas & Urli Setup',
      'Banana Tree Stems & Traditional Backdrop Fabrics',
      'Colorful Rangoli Design at the Entryway',
      'Low Floor Diwan Sitting Cushions & Bolsters'
    ]
  }
];

async function seed() {
  console.log(`Attempting to connect to MongoDB at: ${MONGODB_URI}`);
  try {
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
    console.log('Successfully connected to MongoDB.');

    // 1. Seed Admin
    const db = mongoose.connection.db;
    const adminCollection = db.collection('admins');
    
    // Check if admin already exists
    const existingAdmin = await adminCollection.findOne({ username: ADMIN_USERNAME });
    
    if (existingAdmin) {
      console.log(`Admin user "${ADMIN_USERNAME}" already exists. Skipping creation.`);
    } else {
      console.log(`Creating default admin user: ${ADMIN_USERNAME}`);
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await adminCollection.insertOne({
        username: ADMIN_USERNAME,
        password: hashedPassword
      });
      console.log('Default admin user created successfully.');
    }

    // 2. Seed Services
    const serviceCollection = db.collection('services');
    const existingCount = await serviceCollection.countDocuments();
    
    if (existingCount > 0) {
      console.log(`Services collection already contains ${existingCount} items. Skipping initial services seed.`);
    } else {
      console.log('Seeding initial services database...');
      await serviceCollection.insertMany(initialServices);
      console.log(`Successfully seeded ${initialServices.length} default decoration services.`);
    }

    console.log('Seeding script completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding database:', error);
    process.exit(1);
  }
}

seed();
