require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/minor_project';

mongoose.connect(MONGO, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(async ()=> {
    console.log('Connected, seeding...');
    const users = [
      { name: 'Instructor One', email: 'instructor@college.com', password: 'pass123', role: 'instructor' },
      { name: 'Student One', email: 'student@college.com', password: 'pass123', role: 'student' }
    ];
    for (let u of users) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(u.password, salt);
        await User.create({ name: u.name, email: u.email, password: hash, role: u.role });
        console.log('Created', u.email);
      } else console.log('Already exists', u.email);
    }
    process.exit(0);
  })
  .catch(err => { console.error(err); process.exit(1); });
