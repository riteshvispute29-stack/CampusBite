const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Otp = require('../models/Otp');
const sendEmail = require('../utils/sendEmail');

const router = express.Router();

// Helper to generate JWT
const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// @route POST /api/auth/send-otp
// @desc Send OTP to Host or Guest
router.post('/send-otp', async (req, res) => {
  const { email, role } = req.body;
  if (!email || !role) return res.status(400).json({ msg: 'Email and role are required' });
  if (role !== 'host' && role !== 'guest') return res.status(400).json({ msg: 'Invalid role for OTP login' });

  try {
    console.log("🔥 STEP 1: Route hit");
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log("🔥 STEP 2: OTP generated");

    // Store OTP in DB (upsert)
    await Otp.findOneAndUpdate(
      { email },
      { otp },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Send email
    await sendEmail({
      email,
      subject: 'Your Canteen Login OTP',
      message: `Your OTP is ${otp}. It is valid for 5 minutes.`
    });
    console.log("🔥 STEP 3: Email function completed");

    res.json({ msg: 'OTP sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route POST /api/auth/verify-otp
// @desc Verify OTP for Host or Guest
router.post('/verify-otp', async (req, res) => {
  const { email, otp, role } = req.body;

  try {
    const otpRecord = await Otp.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ msg: 'Invalid or expired OTP' });

    // OTP is valid, remove it
    await Otp.deleteOne({ _id: otpRecord._id });

    // Check if user exists, else create
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email, role });
      await user.save();
    } else if (user.role !== role) {
      if (user.role === 'host' && role === 'guest') {
        // Allow host to login as guest maybe? Or reject mismatch. 
        // We'll reject mismatch strictly if someone tries to login as host using guest email
        return res.status(403).json({ msg: 'Role mismatch' });
      }
    }

    const token = generateToken(user);
    res.json({ token, user: { id: user._id, email: user.email, role: user.role } });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route POST /api/auth/login-academic
// @desc Login Student or Teacher
router.post('/login-academic', async (req, res) => {
  const { id, password, role } = req.body;
  // student/teacher: 8-digit moodle id
  if (!id || !password || (role !== 'student' && role !== 'teacher')) {
    return res.status(400).json({ msg: 'Invalid details' });
  }

  // Validate student/teacher logic
  const expectedPassword = `${id}@apsit`;
  if (password !== expectedPassword) {
    return res.status(400).json({ msg: 'Invalid ID/Password combination' });
  }

  try {
    let user = await User.findOne({ moodleId: id });
    if (!user) {
      const email = `${id}@apsit.edu.in`; // mock email
      user = await User.findOne({ email });

      if (user) {
        // If they previously logged in as guest/host with this email, upgrade their account
        user.moodleId = id;
        user.role = role;
      } else {
        user = new User({ moodleId: id, email, role });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
      await user.save();
    }

    const token = generateToken(user);
    res.json({ token, user: { id: user._id, moodleId: user.moodleId, role: user.role } });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
