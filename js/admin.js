require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

mongoose.connect('mongodb://localhost:27017/pak-edutool')
  .then(() => console.log('Connected'))
  .catch(err => console.error(err));

const userSchema = new mongoose.Schema({ name: String, email: String, password: String, role: String });
const User = mongoose.model('User', userSchema);

async function fix() {
  const admin = await User.findOne({ role: 'admin' });
  if (admin) {
    console.log('Admin found:', admin.email);
    // Reset password
    const newHash = await bcrypt.hash('Admin@123', 10);
    admin.password = newHash;
    await admin.save();
    console.log('Password reset to Admin@123');
  } else {
    console.log('No admin found. Creating one...');
    const hash = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'Super Admin',
      email: 'admin@example.com',
      password: hash,
      role: 'admin',
      isApprovedInstructor: true
    });
    console.log('Admin created');
  }
  process.exit();
}

fix();