import User from '../models/User.js';
import {
  generateAccessToken,
  generateRefreshToken,
} from '../utils/token.js';

function buildAuthResponse(user) {
  const payload = { id: user.id, role: user.role };
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
}

export async function register(req, res) {
  const { name, email, password, phone } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: 'Email already in use' });

  const user = await User.create({ name, email, password, phone, role: 'customer' });
  res.status(201).json(buildAuthResponse(user));
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  res.json(buildAuthResponse(user));
}

export async function me(req, res) {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
}

export async function deleteAccount(req, res) {
  await User.findByIdAndDelete(req.user.id);
  res.status(204).send();
}

