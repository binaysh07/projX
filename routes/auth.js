import express from 'express';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import auth, { requireRole } from '../middleware/auth.js';
// Example: Admin-only protected route
router.get('/admin-data', auth, requireRole('admin'), (req, res) => {
  res.json({ message: 'This is protected admin data.', user: req.user });
});
import crypto from 'crypto';
// Protected route: Get current user info
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-__v -refreshToken');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user', details: err.message });
  }
});

// Refresh token endpoint
router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(400).json({ error: 'No refresh token provided' });
  try {
    const user = await User.findOne({ refreshToken });
    if (!user) return res.status(401).json({ error: 'Invalid refresh token' });
    // Issue new JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Failed to refresh token', details: err.message });
  }
});

const router = express.Router();

// GitHub OAuth: Step 1 - Redirect to GitHub
router.get('/github', (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUri = `${req.protocol}://${req.get('host')}/auth/github/callback`;
  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user:email`;
  res.redirect(githubAuthUrl);
});

// GitHub OAuth: Step 2 - Callback
router.get('/github/callback', async (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).json({ error: 'No code provided' });

  try {
    // Exchange code for access token
    const tokenRes = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      },
      { headers: { Accept: 'application/json' } }
    );
    const accessToken = tokenRes.data.access_token;
    if (!accessToken) throw new Error('No access token received');
    console.log('✅ GitHub token received');

    // Fetch user profile from GitHub
    const userRes = await axios.get('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const emailRes = await axios.get('https://api.github.com/user/emails', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const githubUser = userRes.data;
    const primaryEmail = (emailRes.data.find(e => e.primary && e.verified) || emailRes.data[0] || {}).email || '';

    // Upsert user in MongoDB
    let user = await User.findOne({ githubId: githubUser.id });
    let isNew = false;
    if (!user) {
      // Assign role based on email or logic (customize as needed)
      let role = 'user';
      if (primaryEmail.endsWith('@yourcompany.com')) role = 'developer';
      // You can add more logic for 'contributor', 'both', etc.
      user = await User.create({
        githubId: githubUser.id,
        username: githubUser.login,
        email: primaryEmail,
        avatar: githubUser.avatar_url,
        role,
      });
      isNew = true;
      console.log('✅ User created:', user.username, '| Role:', user.role);
    } else {
      // Update profile if changed
      user.username = githubUser.login;
      user.email = primaryEmail;
      user.avatar = githubUser.avatar_url;
      // Optionally update role here
      await user.save();
      console.log('ℹ️ User updated:', user.username);
    }

    // Generate refresh token (secure random string)
    const refreshToken = crypto.randomBytes(40).toString('hex');
    user.refreshToken = refreshToken;
    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    console.log('✅ JWT generated for user:', user.username);

    // Redirect to frontend with both tokens
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendUrl}/auth/callback?token=${token}&refreshToken=${refreshToken}`);
  } catch (err) {
    console.error('❌ GitHub OAuth error:', err.message);
    res.status(500).json({ error: 'GitHub OAuth failed', details: err.message });
  }
});

export default router;
