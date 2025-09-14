import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import db from './database.js';
import dotenv from 'dotenv';

dotenv.config();

passport.use(new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL || "/auth/google/callback",
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const googleId = profile.id;
      const name = profile.displayName;
      const email = profile.emails?.[0]?.value || null;
      const picture = profile.photos?.[0]?.value || null;

      // Check if user exists
      const [existingUsers] = await db.execute(
        'SELECT * FROM users WHERE google_id = ?',
        [googleId]
      );

      if (existingUsers.length > 0) {
        // Update user info if necessary
        await db.execute(
          'UPDATE users SET name = ?, email = ?, picture = ? WHERE google_id = ?',
          [name, email, picture, googleId]
        );
        return done(null, existingUsers[0]);
      } else {
        // Insert new user
        const [result] = await db.execute(
          'INSERT INTO users (google_id, name, email, picture) VALUES (?, ?, ?, ?)',
          [googleId, name, email, picture]
        );

        const [newUser] = await db.execute(
          'SELECT * FROM users WHERE id = ?',
          [result.insertId]
        );

        return done(null, newUser[0]);
      }
    } catch (error) {
      console.error("❌ Passport error:", error);
      return done(error, null);
    }
  }
));

// Session handling
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    done(null, users[0]);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
