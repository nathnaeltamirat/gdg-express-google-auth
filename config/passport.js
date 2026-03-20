import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { CLIENT_ID, CLIENT_SECRET } from "./env.js";
import User from "../models/user.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      callbackURL: "http://localhost:5000/api/v1/auth/google/callback",
    },
    async (access_token, refresh_token, profile, done) => {
      try {
        let user = await User.findOne({ googleId: profile.id });
        if (user) return done(null, user);
        user = await User.findOne({
          email: profile.emails[0].value,
        });

        if (user) {
          user.googleId = profile.id;
          await user.save();
          return done(null, user);
        }
        user = await User.create({
          googleId: profile.id,
          email: profile.emails[0].value,
          fullName: profile.displayName,
        });
        return done(null, user);
      } catch (err) {
        done(err, null);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export default passport;
