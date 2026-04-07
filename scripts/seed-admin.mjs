import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.DATABASE_URL || 'mongodb://localhost:27017/murphapp';

// User Schema
const userSchema = new mongoose.Schema({
  openId: { type: String, required: true, unique: true, sparse: true },
  firstName: String,
  lastName: String,
  email: { type: String, unique: true, sparse: true },
  phoneNumber: String,
  passwordHash: String,
  dateOfBirth: Date,
  nationality: String,
  kycStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'verified' },
  kycVerificationLevel: { type: String, enum: ['level1', 'level2', 'level3'], default: 'level3' },
  addressStreet: String,
  addressCity: String,
  addressState: String,
  addressPostalCode: String,
  addressCountry: String,
  addressVerified: { type: Boolean, default: true },
  language: { type: String, default: 'en' },
  timezone: { type: String, default: 'UTC' },
  theme: { type: String, enum: ['light', 'dark'], default: 'dark' },
  status: { type: String, enum: ['active', 'suspended', 'closed'], default: 'active' },
  role: { type: String, enum: ['user', 'admin'], default: 'admin' },
  loginMethod: String,
  lastSignedIn: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

async function seedAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const User = mongoose.model('User', userSchema);

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'elishaejimofor@gmail.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      await mongoose.disconnect();
      return;
    }

    // Hash password
    const passwordHash = await bcryptjs.hash('Murphine2408', 10);

    // Create admin user
    const adminUser = new User({
      openId: 'admin-' + Date.now(),
      firstName: 'Elisha',
      lastName: 'Ejimofor',
      email: 'elishaejimofor@gmail.com',
      passwordHash,
      phoneNumber: '+1234567890',
      nationality: 'Nigerian',
      kycStatus: 'verified',
      kycVerificationLevel: 'level3',
      addressStreet: '123 Admin Street',
      addressCity: 'Lagos',
      addressState: 'Lagos',
      addressPostalCode: '100001',
      addressCountry: 'Nigeria',
      addressVerified: true,
      language: 'en',
      timezone: 'Africa/Lagos',
      theme: 'dark',
      status: 'active',
      role: 'admin',
      loginMethod: 'email',
      lastSignedIn: new Date(),
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('Email: elishaejimofor@gmail.com');
    console.log('Password: Murphine2408');
    console.log('Role: admin');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding admin user:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedAdmin();
