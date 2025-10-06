const express = require("express");
const app = express();
const port = 3000;

const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.use(
  session({
    secret: "luffyisnika",
    resave: false,
    saveUninitialized: true,
  })
);

app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

const users = [{ id: 1, username: "manan", password: "manan@123" }];

passport.use(
  new LocalStrategy((username, password, done) => {
    const user = users.find((u) => u.username === username);
    if (!user) return done(null, false, { message: "Incorrect username" });
    if (user.password !== password)
      return done(null, false, { message: "Incorrect password" });
    return done(null, user);
  })
);

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user);
});

const SHELVES = 100;
let shelves = Array.from({ length: SHELVES }, (_, i) => ({
  id: i + 1,
  isAvailable: true,
  token: null,
  user: "",
}));

function generateToken() {
  let num = 0;
  num = Math.floor(Math.random() * 1000) + 1;
  return num;
}

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/user/login");
}

app.get("/", (req, res) => {
  res.redirect("/shelf");
});

app.get("/shelf", (req, res) => {
  const successMsg = req.flash("success");
  const errorMsg = req.flash("error");

  res.render("templates/shelf", {
    message: successMsg.length ? successMsg[0] : errorMsg[0],
    user: req.user,
  });
});

app.post("/shelf/assign", isLoggedIn, (req, res) => {
  let data = {
    available: false,
    shelfId: null,
    token: null,
    user: "",
  };

  for (let i = 0; i < shelves.length; i++) {
    if (shelves[i].isAvailable) {
      data.available = true;
      data.shelfId = shelves[i].id;
      data.token = generateToken();
      data.user = req.user;

      shelves[i].isAvailable = false;
      shelves[i].token = data.token;
      shelves[i].user = req.user.username;
      break;
    }
  }

  if (!data.available) {
    req.flash("error", "All shelves are full");
    return res.redirect("/shelf");
  }

  res.render("templates/assign", { data });
});

app.post("/shelf/retrieve", isLoggedIn, (req, res) => {
  const successMsg = req.flash("success");
  const errorMsg = req.flash("error");

  res.render("templates/retrieve", {
    message: successMsg.length ? successMsg[0] : errorMsg[0],
    user: req.user,
  });
});

app.get("/shelf/retrieve", (req, res) => {
  const message = req.flash("error");
  res.render("templates/retrieve", { message });
});

app.put("/shelf", isLoggedIn, (req, res) => {
  let { shelfId, tokenId } = req.body;
  shelfId = parseInt(shelfId, 10);
  tokenId = parseInt(tokenId, 10);

  let shelf = shelves[shelfId - 1];

  if (!shelf || shelfId < 1 || shelfId > SHELVES) {
    req.flash("error", "Invalid Shelf Id");
    return res.redirect("/shelf/retrieve");
  }

  if (shelf.isAvailable) {
    req.flash("error", "Shelf was not occupied. Please check Shelf Id.");
    return res.status(400).redirect("/shelf/retrieve");
  }

  if (shelf.user !== req.user.username) {
    req.flash("error", "This shelf does not belong to you.");
    return res.status(403).redirect("/shelf/retrieve");
  }

  let tokenCheck = shelf.token == tokenId;

  if (!tokenCheck) {
    req.flash("error", "Token is wrong, please check token id.");
    return res.status(400).redirect("/shelf/retrieve");
  }

  shelf.isAvailable = true;
  shelf.token = null;
  shelf.user = "";

  req.flash("success", "Shelf successfully emptied.");
  res.redirect("/shelf");
});

app.get("/user/register", (req, res) => {
  res.render("templates/user/register");
});

app.get("/user/login", (req, res) => {
  res.render("templates/user/login");
});

app.post("/auth/register", (req, res, next) => {
  const { username, password } = req.body;

  if (users.find((u) => u.username === username)) {
    return res.status(400).send("Username already exists");
  }

  const newUser = { id: users.length + 1, username, password };
  users.push(newUser);

  // req.flash("success", "Registration successfull");
  // res.redirect("/shelf");

  req.login(newUser, (err) => {
    if (err) return next(err);
    req.flash("success", "Registration successful! You are now logged in.");
    return res.redirect("/shelf");
  });
});

app.post(
  "/auth/login",
  passport.authenticate("local", {
    successRedirect: "/shelf",
    failureRedirect: "/user/login",
    failureFlash: true,
  })
);

app.delete("/auth/logout", (req, res) => {
  req.logout(() => {
    req.flash("success", "Logged out successfully");
    res.redirect("/shelf");
  });
});

app.get("/shelf/status", (req, res) => {
  const occupied = shelves
    .filter((shelf) => !shelf.isAvailable)
    .map((shelf) => shelf.id);

  console.log(occupied);
  res.render("templates/status", { occupied, SHELVES });
});

app.get("/config", (req, res) => {
  const safeUsers = users.map((u) => ({ id: u.id, username: u.username }));
  res.render("templates/config", { users: safeUsers });
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
