// index.js
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const connectDB = require('./db');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
require('dotenv').config();

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('This origin is not allowed by CORS.'));
    },
  })
);
app.use(express.json());
const uploadRoot = process.env.UPLOAD_DIR || path.join(__dirname, 'uploads');
const uploadDirectory = path.join(uploadRoot, 'sell-requests');
fs.mkdirSync(uploadDirectory, { recursive: true });
app.use('/uploads', express.static(uploadRoot));

const sellPhotoUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (req, file, callback) => {
      const extension = file.mimetype === 'image/png' ? '.png' : '.jpg';
      callback(null, `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${extension}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, callback) => {
    if (!['image/jpeg', 'image/png'].includes(file.mimetype)) {
      callback(new Error('Only JPG and PNG images are allowed.'));
      return;
    }
    callback(null, true);
  },
});

const handleSellPhotoUpload = (req, res, next) => {
  sellPhotoUpload.array('photos', 5)(req, res, (error) => {
    if (error) {
      return res.status(400).json({ message: error.message || 'Unable to upload photos.' });
    }
    return next();
  });
};

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    phone: { type: String, trim: true, default: '' },
    password: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  },
  { timestamps: true }
);

const adminSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Admin = mongoose.models.Admin || mongoose.model('Admin', adminSchema);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'residential',
        'commercial',
        'apartments',
        'villas',
        'independent-houses',
        'plots-land',
        'office-spaces',
        'new-projects',
      ],
    },
    type: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Pending', 'Active', 'Featured', 'Sold'], default: 'Active' },
    listingPurpose: { type: String, enum: ['Buy', 'Sell'], default: 'Buy' },
    priceNumeric: { type: Number, required: true, min: 1 },
    priceLabel: { type: String, trim: true, default: '' },
    area: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    possession: { type: String, trim: true, default: '' },
    ownerName: { type: String, trim: true, default: '' },
    ownerPhone: { type: String, trim: true, default: '' },
    sellRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SellRequest',
      unique: true,
      sparse: true,
    },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    image: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

const Property = mongoose.models.Property || mongoose.model('Property', propertySchema);
const sellRequestSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    propertyType: { type: String, required: true, trim: true },
    propertyCategory: { type: String, required: true, trim: true },
    propertyFor: { type: String, required: true, trim: true },
    propertyTitle: { type: String, required: true, trim: true },
    propertyDescription: { type: String, required: true, trim: true },
    priceNumeric: { type: Number, required: true, min: 1 },
    priceLabel: { type: String, required: true, trim: true },
    area: { type: String, trim: true, default: '' },
    location: { type: String, required: true, trim: true },
    photos: { type: [String], required: true, validate: (photos) => photos.length > 0 },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    approvedPropertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
  },
  { timestamps: true }
);
const SellRequest =
  mongoose.models.SellRequest || mongoose.model('SellRequest', sellRequestSchema);
const enquirySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: '' },
    property: { type: String, required: true, trim: true },
    propertyLocation: { type: String, required: true, trim: true },
    propertyImage: { type: String, trim: true, default: '' },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    propertyTitle: { type: String, required: true, trim: true },
    propertyLocation: { type: String, required: true, trim: true },
    propertyImage: { type: String, trim: true, default: '' },
    userName: { type: String, required: true, trim: true },
    userEmail: { type: String, required: true, trim: true, lowercase: true },
    bookingDate: { type: String, required: true, trim: true },
    checkInDate: { type: String, required: true, trim: true },
    amountNumeric: { type: Number, required: true, min: 1 },
    amountLabel: { type: String, required: true, trim: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
  },
  { timestamps: true }
);

const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
const jwtSecret =
  process.env.JWT_SECRET ||
  (process.env.NODE_ENV === 'production' ? '' : 'development-only-change-this-secret');
if (!jwtSecret) {
  throw new Error('JWT_SECRET environment variable is required in production.');
}

const createToken = (account, role) =>
  jwt.sign(
    { id: account._id, role },
    jwtSecret,
    { expiresIn: '7d' }
  );

const requireAdmin = (req, res, next) => {
  const authorization = req.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Admin sign-in is required.' });
  }

  try {
    const account = jwt.verify(token, jwtSecret);
    if (typeof account === 'string' || account.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access is required.' });
    }
    req.adminId = account.id;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Admin sign-in is required.' });
  }
};

const requireUser = async (req, res, next) => {
  const authorization = req.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'User sign-in is required.' });
  }

  try {
    const account = jwt.verify(token, jwtSecret);
    if (typeof account === 'string' || account.role !== 'user') {
      return res.status(403).json({ message: 'User access is required.' });
    }
    const user = await User.findById(account.id).select('status');
    if (!user || user.status === 'Inactive') {
      return res.status(401).json({ message: 'This user account is unavailable.' });
    }
    req.userId = account.id;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'User sign-in is required.' });
  }
};

const publicAccount = (account) => ({
  id: account._id,
  fullName: account.fullName,
  email: account.email,
  phone: account.phone || '',
  status: account.status || 'Active',
});

const registerUser = async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = normalizeEmail(req.body.email);
    const phone = String(req.body.phone || '').trim();
    const password = String(req.body.password || '');

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const account = await User.create({
      fullName,
      email,
      phone,
      password: await bcrypt.hash(password, 12),
    });

    const token = createToken(account, 'user');
    return res.status(201).json({ message: 'Account created successfully.', token, user: publicAccount(account) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }
    console.error('User registration error:', error);
    return res.status(500).json({ message: 'Unable to create account.' });
  }
};

const loginUser = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const account = await User.findOne({ email });
    if (
      !account ||
      account.status === 'Inactive' ||
      !(await bcrypt.compare(password, account.password))
    ) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = createToken(account, 'user');
    return res.json({ message: 'Signed in successfully.', token, user: publicAccount(account) });
  } catch (error) {
    console.error('User login error:', error);
    return res.status(500).json({ message: 'Unable to sign in.' });
  }
};

const registerAdmin = async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = normalizeEmail(req.body.email);
    const accessCode = String(req.body.accessCode || '').trim();
    const password = String(req.body.password || '');

    if (!fullName || !email || !accessCode || !password) {
      return res.status(400).json({ message: 'Name, email, access code and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }
    if (process.env.ADMIN_ACCESS_CODE && accessCode !== process.env.ADMIN_ACCESS_CODE) {
      return res.status(403).json({ message: 'Invalid admin access code.' });
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An admin account with this email already exists.' });
    }

    const account = await Admin.create({
      fullName,
      email,
      password: await bcrypt.hash(password, 12),
    });

    const token = createToken(account, 'admin');
    return res.status(201).json({ message: 'Admin account created successfully.', token, admin: publicAccount(account) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An admin account with this email already exists.' });
    }
    console.error('Admin registration error:', error);
    return res.status(500).json({ message: 'Unable to create admin account.' });
  }
};

const loginAdmin = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const account = await Admin.findOne({ email });
    if (!account || !(await bcrypt.compare(password, account.password))) {
      return res.status(401).json({ message: 'Invalid admin email or password.' });
    }

    const token = createToken(account, 'admin');
    return res.json({ message: 'Signed in successfully.', token, admin: publicAccount(account) });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ message: 'Unable to sign in.' });
  }
};

app.post('/api/auth/register', registerUser);
app.post('/api/auth/login', loginUser);
app.post('/api/register', registerUser);
app.post('/api/login', loginUser);

app.post('/api/admin/register', registerAdmin);
app.post('/api/admin/login', loginAdmin);

app.get('/api/admin/me', requireAdmin, async (req, res) => {
  try {
    const account = await Admin.findById(req.adminId).select('fullName email');
    if (!account) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }
    return res.json({ admin: publicAccount(account) });
  } catch (error) {
    console.error('Admin profile lookup error:', error);
    return res.status(500).json({ message: 'Unable to load admin account.' });
  }
});

app.patch('/api/admin/account', requireAdmin, async (req, res) => {
  try {
    const account = await Admin.findById(req.adminId);
    if (!account) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }

    const currentPassword = String(req.body.currentPassword || '');
    if (!currentPassword || !(await bcrypt.compare(currentPassword, account.password))) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    if (req.body.email !== undefined) {
      const email = normalizeEmail(req.body.email);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: 'Enter a valid email address.' });
      }
      account.email = email;
    }

    if (req.body.newPassword !== undefined) {
      const newPassword = String(req.body.newPassword);
      if (newPassword.length < 6) {
        return res.status(400).json({ message: 'New password must be at least 6 characters.' });
      }
      account.password = await bcrypt.hash(newPassword, 12);
    }

    if (req.body.email === undefined && req.body.newPassword === undefined) {
      return res.status(400).json({ message: 'Provide an email or a new password to update.' });
    }

    await account.save();
    const token = createToken(account, 'admin');
    return res.json({
      message: 'Admin account updated successfully.',
      token,
      admin: publicAccount(account),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'An admin account with this email already exists.' });
    }
    console.error('Admin account update error:', error);
    return res.status(500).json({ message: 'Unable to update admin account.' });
  }
});

app.get('/api/admin/dashboard', requireAdmin, async (req, res) => {
  try {
    const activePropertyFilter = { status: { $in: ['Active', 'Featured'] } };
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);

    const [
      totalProperties,
      buyProperties,
      sellProperties,
      totalUsers,
      totalEnquiries,
      totalBookings,
      recentProperties,
      recentEnquiries,
      propertiesByType,
      monthlyProperties,
      monthlyEnquiries,
      monthlyBookings,
    ] = await Promise.all([
      Property.countDocuments(activePropertyFilter),
      Property.countDocuments({
        ...activePropertyFilter,
        $or: [{ listingPurpose: 'Buy' }, { listingPurpose: { $exists: false } }],
      }),
      Property.countDocuments({
        ...activePropertyFilter,
        listingPurpose: 'Sell',
      }),
      User.countDocuments(),
      Enquiry.countDocuments(),
      Booking.countDocuments(),
      Property.find(activePropertyFilter).sort({ createdAt: -1 }).limit(6).lean(),
      Enquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
      Property.aggregate([
        { $match: activePropertyFilter },
        { $group: { _id: '$type', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 4 },
      ]),
      Property.aggregate([
        { $match: { ...activePropertyFilter, createdAt: { $gte: sixMonthsAgo } } },
        {
          $group: {
            _id: {
              month: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
              purpose: { $ifNull: ['$listingPurpose', 'Buy'] },
            },
            count: { $sum: 1 },
          },
        },
      ]),
      Enquiry.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
      ]),
      Booking.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    const months = Array.from({ length: 6 }, (_, index) => {
      const month = new Date(sixMonthsAgo);
      month.setMonth(sixMonthsAgo.getMonth() + index);
      return {
        key: `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`,
        label: month.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
        buy: 0,
        sell: 0,
        enquiries: 0,
        bookings: 0,
      };
    });
    const monthsByKey = new Map(months.map((month) => [month.key, month]));

    for (const entry of monthlyProperties) {
      const month = monthsByKey.get(entry._id.month);
      if (month && entry._id.purpose === 'Sell') month.sell = entry.count;
      else if (month) month.buy = entry.count;
    }
    for (const entry of monthlyEnquiries) {
      const month = monthsByKey.get(entry._id);
      if (month) month.enquiries = entry.count;
    }
    for (const entry of monthlyBookings) {
      const month = monthsByKey.get(entry._id);
      if (month) month.bookings = entry.count;
    }

    return res.json({
      stats: {
        totalProperties,
        buyProperties,
        sellProperties,
        totalUsers,
        totalEnquiries,
        totalBookings,
      },
      recentProperties,
      recentEnquiries,
      propertiesByType,
      monthlyOverview: months,
    });
  } catch (error) {
    console.error('Admin dashboard data error:', error);
    return res.status(500).json({ message: 'Unable to load dashboard data.' });
  }
});

app.get('/api/admin/users', requireAdmin, async (req, res) => {
  try {
    const users = await User.find()
      .select('fullName email phone status createdAt')
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ users });
  } catch (error) {
    console.error('Admin user listing error:', error);
    return res.status(500).json({ message: 'Unable to load users.' });
  }
});

app.patch('/api/admin/users/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID.' });
    }
    const updates = {};
    for (const field of ['fullName', 'email', 'phone', 'status']) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    if (updates.email !== undefined) updates.email = normalizeEmail(updates.email);
    if (updates.fullName !== undefined) updates.fullName = String(updates.fullName).trim();
    if (updates.phone !== undefined) updates.phone = String(updates.phone).trim();
    if (updates.status !== undefined && !['Active', 'Inactive'].includes(updates.status)) {
      return res.status(400).json({ message: 'Please select a valid user status.' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select('fullName email phone status createdAt');
    if (!user) return res.status(404).json({ message: 'User not found.' });
    return res.json({ message: 'User updated successfully.', user });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'That email address is already in use.' });
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Please enter valid user details.' });
    }
    console.error('Admin user update error:', error);
    return res.status(500).json({ message: 'Unable to update user.' });
  }
});

app.delete('/api/admin/users/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID.' });
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    return res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error('Admin user deletion error:', error);
    return res.status(500).json({ message: 'Unable to delete user.' });
  }
});

app.get('/api/properties', async (req, res) => {
  try {
    const properties = await Property.find({
      $or: [{ listingPurpose: 'Buy' }, { listingPurpose: { $exists: false } }],
      status: { $in: ['Active', 'Featured'] },
    }).sort({ createdAt: -1 }).lean();
    return res.json({ properties });
  } catch (error) {
    console.error('Property listing error:', error);
    return res.status(500).json({ message: 'Unable to load properties.' });
  }
});

app.get('/api/admin/properties', requireAdmin, async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 }).lean();
    return res.json({ properties });
  } catch (error) {
    console.error('Admin property listing error:', error);
    return res.status(500).json({ message: 'Unable to load properties.' });
  }
});

app.get('/api/properties/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid property ID.' });
    }
    const property = await Property.findOne({
      _id: req.params.id,
      status: { $in: ['Active', 'Featured'] },
    }).lean();
    if (!property) return res.status(404).json({ message: 'Property not found.' });
    return res.json({ property });
  } catch (error) {
    console.error('Property detail error:', error);
    return res.status(500).json({ message: 'Unable to load property details.' });
  }
});

app.get('/api/sell-properties', async (req, res) => {
  try {
    const properties = await Property.find({
      listingPurpose: 'Sell',
      status: { $in: ['Active', 'Featured'] },
    }).sort({ createdAt: -1 }).lean();
    return res.json({ properties });
  } catch (error) {
    console.error('Sell property listing error:', error);
    return res.status(500).json({ message: 'Unable to load properties for sale.' });
  }
});

app.post('/api/properties', requireAdmin, async (req, res) => {
  try {
    const property = await Property.create({
      title: String(req.body.title || '').trim(),
      location: String(req.body.location || '').trim(),
      city: String(req.body.city || '').trim(),
      category: String(req.body.category || '').trim().toLowerCase(),
      type: String(req.body.type || '').trim(),
      status: String(req.body.status || 'Active').trim(),
      listingPurpose: 'Buy',
      priceNumeric: Number(req.body.priceNumeric),
      priceLabel: String(req.body.priceLabel || '').trim(),
      area: String(req.body.area || '').trim(),
      bedrooms: Number(req.body.bedrooms) || 0,
      bathrooms: Number(req.body.bathrooms) || 0,
      image: String(req.body.image || '').trim(),
    });
    return res.status(201).json({ message: 'Property added successfully.', property });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Please enter valid property details.' });
    }
    console.error('Property creation error:', error);
    return res.status(500).json({ message: 'Unable to add property.' });
  }
});

app.patch('/api/admin/properties/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid property ID.' });
    }

    const updates = {};
    for (const field of ['title', 'location', 'city', 'type', 'status', 'priceLabel', 'area', 'image']) {
      if (req.body[field] !== undefined) {
        updates[field] = String(req.body[field]).trim();
      }
    }
    for (const field of ['priceNumeric', 'bedrooms', 'bathrooms']) {
      if (req.body[field] !== undefined) {
        const value = Number(req.body[field]);
        if (!Number.isFinite(value)) {
          return res.status(400).json({ message: `Enter a valid ${field}.` });
        }
        updates[field] = value;
      }
    }

    if (
      (updates.priceNumeric !== undefined && updates.priceNumeric < 1) ||
      (updates.bedrooms !== undefined && updates.bedrooms < 0) ||
      (updates.bathrooms !== undefined && updates.bathrooms < 0)
    ) {
      return res.status(400).json({ message: 'Price must be positive and room counts cannot be negative.' });
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Provide at least one property field to update.' });
    }

    const property = await Property.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!property) return res.status(404).json({ message: 'Property not found.' });
    return res.json({ message: 'Property updated successfully.', property });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Please enter valid property details.' });
    }
    console.error('Property update error:', error);
    return res.status(500).json({ message: 'Unable to update property.' });
  }
});

app.delete('/api/admin/properties/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid property ID.' });
    }
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found.' });
    return res.json({ message: 'Property deleted successfully.' });
  } catch (error) {
    console.error('Property deletion error:', error);
    return res.status(500).json({ message: 'Unable to delete property.' });
  }
});

app.post('/api/sell-requests', requireUser, handleSellPhotoUpload, async (req, res) => {
  const uploadedFiles = req.files || [];
  try {
    const categoryMap = {
      Residential: 'residential',
      Commercial: 'commercial',
      'Plots & Land': 'plots-land',
      'New Projects': 'new-projects',
    };
    const priceLabel = String(req.body.price || '').trim();
    const priceNumeric = Number(priceLabel.replace(/[^\d]/g, ''));
    const location = String(req.body.location || '').trim();
    const user = await User.findById(req.userId);

    if (!user) return res.status(404).json({ message: 'User account could not be found.' });
    if (
      !String(req.body.fullName || '').trim() ||
      !String(req.body.phone || '').trim() ||
      !categoryMap[req.body.propertyCategory] ||
      !String(req.body.propertyType || '').trim() ||
      !String(req.body.propertyFor || '').trim() ||
      !String(req.body.propertyTitle || '').trim() ||
      !String(req.body.propertyDescription || '').trim() ||
      !Number.isFinite(priceNumeric) ||
      priceNumeric < 1 ||
      !location ||
      uploadedFiles.length === 0
    ) {
      return res.status(400).json({
        message: 'Please provide all required property details and at least one photo.',
      });
    }

    const photos = uploadedFiles.map(
      (file) => `/uploads/sell-requests/${file.filename}`
    );
    const sellRequest = await SellRequest.create({
      userId: user._id,
      fullName: String(req.body.fullName).trim(),
      phone: String(req.body.phone).trim(),
      email: String(req.body.email || user.email).trim().toLowerCase(),
      propertyType: String(req.body.propertyType).trim(),
      propertyCategory: req.body.propertyCategory,
      propertyFor: String(req.body.propertyFor).trim(),
      propertyTitle: String(req.body.propertyTitle).trim(),
      propertyDescription: String(req.body.propertyDescription).trim(),
      priceNumeric,
      priceLabel: `₹ ${priceNumeric.toLocaleString('en-IN')}`,
      area: String(req.body.area || '').trim(),
      location,
      photos,
    });
    return res.status(201).json({
      message: 'Property submitted successfully and is pending admin review.',
      sellRequest,
    });
  } catch (error) {
    console.error('Sell request creation error:', error);
    return res.status(500).json({ message: 'Unable to submit the property for review.' });
  }
});

app.get('/api/admin/sell-requests', requireAdmin, async (req, res) => {
  try {
    const sellRequests = await SellRequest.find().sort({ createdAt: -1 }).lean();
    return res.json({ sellRequests });
  } catch (error) {
    console.error('Sell request listing error:', error);
    return res.status(500).json({ message: 'Unable to load sell requests.' });
  }
});

app.patch('/api/admin/sell-requests/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid sell request ID.' });
    }
    const status = String(req.body.status || '');
    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Please select a valid request status.' });
    }

    const sellRequest = await SellRequest.findById(req.params.id);
    if (!sellRequest) return res.status(404).json({ message: 'Sell request not found.' });

    if (status === 'Approved') {
      let property = sellRequest.approvedPropertyId
        ? await Property.findById(sellRequest.approvedPropertyId)
        : await Property.findOne({ sellRequestId: sellRequest._id });
      if (!property) {
        const categoryMap = {
          Residential: 'residential',
          Commercial: 'commercial',
          'Plots & Land': 'plots-land',
          'New Projects': 'new-projects',
        };
        const city = sellRequest.location.split(',').pop().trim();
        property = await Property.create({
          title: sellRequest.propertyTitle,
          location: sellRequest.location,
          city,
          category: categoryMap[sellRequest.propertyCategory],
          type: sellRequest.propertyType,
          status: 'Pending',
          listingPurpose: 'Sell',
          sellRequestId: sellRequest._id,
          priceNumeric: sellRequest.priceNumeric,
          priceLabel: sellRequest.priceLabel,
          area: sellRequest.area,
          description: sellRequest.propertyDescription,
          possession: sellRequest.propertyFor,
          ownerName: sellRequest.fullName,
          ownerPhone: sellRequest.phone,
          image: sellRequest.photos[0] || '',
        });
      }

      sellRequest.approvedPropertyId = property._id;
      sellRequest.status = 'Approved';
      await sellRequest.save();
      property.status = 'Active';
      await property.save();
    } else {
      sellRequest.status = status;
      await sellRequest.save();
      if (sellRequest.approvedPropertyId) {
        await Property.findByIdAndUpdate(sellRequest.approvedPropertyId, {
          status: 'Pending',
        });
      }
    }

    return res.json({ message: 'Sell request updated successfully.', sellRequest });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: 'Please enter valid sell request details.' });
    }
    console.error('Sell request update error:', error);
    return res.status(500).json({ message: 'Unable to update sell request.' });
  }
});

app.post('/api/enquiries', requireUser, async (req, res) => {
  try {
    const propertyId = String(req.body.propertyId || '');
    const message = String(req.body.message || '').trim();
    if (!mongoose.isValidObjectId(propertyId) || !message) {
      return res.status(400).json({ message: 'A property and enquiry message are required.' });
    }

    const [user, property] = await Promise.all([
      User.findById(req.userId),
      Property.findById(propertyId),
    ]);
    if (!user || !property) {
      return res.status(404).json({ message: 'User or property could not be found.' });
    }

    const enquiry = await Enquiry.create({
      userId: user._id,
      propertyId: property._id,
      name: user.fullName,
      email: user.email,
      phone: user.phone,
      property: property.title,
      propertyLocation: property.location,
      propertyImage: property.image,
      message,
    });
    return res.status(201).json({ message: 'Enquiry submitted successfully.', enquiry });
  } catch (error) {
    console.error('Enquiry creation error:', error);
    return res.status(500).json({ message: 'Unable to submit enquiry.' });
  }
});

app.post('/api/bookings', requireUser, async (req, res) => {
  try {
    const propertyId = String(req.body.propertyId || '');
    if (!mongoose.isValidObjectId(propertyId)) {
      return res.status(400).json({ message: 'A valid property is required.' });
    }

    const [user, property] = await Promise.all([
      User.findById(req.userId),
      Property.findById(propertyId),
    ]);
    if (!user || !property) {
      return res.status(404).json({ message: 'User or property could not be found.' });
    }
    if (property.status === 'Sold') {
      return res.status(409).json({ message: 'This property is no longer available.' });
    }

    const today = new Date().toLocaleDateString('en-IN');
    const checkInDate = String(req.body.checkInDate || today).trim();
    const amountNumeric = Number(property.priceNumeric);
    const booking = await Booking.create({
      userId: user._id,
      propertyId: property._id,
      propertyTitle: property.title,
      propertyLocation: property.location,
      propertyImage: property.image,
      userName: user.fullName,
      userEmail: user.email,
      bookingDate: today,
      checkInDate,
      amountNumeric,
      amountLabel: property.priceLabel || `₹ ${amountNumeric.toLocaleString('en-IN')}`,
    });
    return res.status(201).json({ message: 'Booking request submitted successfully.', booking });
  } catch (error) {
    console.error('Booking creation error:', error);
    return res.status(500).json({ message: 'Unable to submit booking request.' });
  }
});

app.get('/api/admin/enquiries', requireAdmin, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();
    return res.json({ enquiries });
  } catch (error) {
    console.error('Enquiry listing error:', error);
    return res.status(500).json({ message: 'Unable to load enquiries.' });
  }
});

app.patch('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid enquiry ID.' });
    }
    const allowedFields = ['name', 'email', 'phone', 'property', 'message', 'status'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' });
    return res.json({ message: 'Enquiry updated successfully.', enquiry });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Please enter valid enquiry details.' });
    }
    console.error('Enquiry update error:', error);
    return res.status(500).json({ message: 'Unable to update enquiry.' });
  }
});

app.delete('/api/admin/enquiries/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid enquiry ID.' });
    }
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' });
    return res.json({ message: 'Enquiry deleted successfully.' });
  } catch (error) {
    console.error('Enquiry deletion error:', error);
    return res.status(500).json({ message: 'Unable to delete enquiry.' });
  }
});

app.get('/api/admin/bookings', requireAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).lean();
    return res.json({ bookings });
  } catch (error) {
    console.error('Booking listing error:', error);
    return res.status(500).json({ message: 'Unable to load bookings.' });
  }
});

app.patch('/api/admin/bookings/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid booking ID.' });
    }
    const allowedFields = [
      'propertyTitle',
      'propertyLocation',
      'userName',
      'userEmail',
      'bookingDate',
      'checkInDate',
      'amountNumeric',
      'amountLabel',
      'status',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    }
    const booking = await Booking.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });
    return res.json({ message: 'Booking updated successfully.', booking });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Please enter valid booking details.' });
    }
    console.error('Booking update error:', error);
    return res.status(500).json({ message: 'Unable to update booking.' });
  }
});

app.delete('/api/admin/bookings/:id', requireAdmin, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid booking ID.' });
    }
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });
    return res.json({ message: 'Booking deleted successfully.' });
  } catch (error) {
    console.error('Booking deletion error:', error);
    return res.status(500).json({ message: 'Unable to delete booking.' });
  }
});

// Connection test route
app.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState; // 1 = connected
  res.status(dbState === 1 ? 200 : 503).json({
    status: dbState === 1 ? 'OK' : 'DISCONNECTED',
    dbState,
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});