import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { User } from './models/user.model.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3000;

// Middleware setup
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Home
app.get('/', (req, res) => {
  res.render("index");
});

// Read users
app.get('/read', async (req, res) => {
  let allUser = await User.find();
  res.render("read", { allUser });
});

// Create user
app.post('/create', async (req, res) => {
  let { name, email, image } = req.body;

  await User.create({
    name,
    email,
    image
  });

  res.redirect("/read");
});

// Delete user
app.get('/delete/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect("/read");
});

// Edit form (GET)
app.get('/edit/:id', async (req, res) => {
  let user = await User.findById(req.params.id);
  res.render("edit", { user });
});

// Update user (POST)
app.post('/update/:id', async (req, res) => {
  let { name, email, image } = req.body;

  await User.findByIdAndUpdate(req.params.id, {
    name,
    email,
    image
  });

  res.redirect("/read");
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
