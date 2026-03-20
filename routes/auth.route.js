import { Router } from "express";
import passport from "../config/passport.js";
const authRouter = Router();

authRouter.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/api/v1/auth/google",
  }),
  (req, res) => {
    console.log(req.user);
    res.send(req.user);
  },
);

export default authRouter;
