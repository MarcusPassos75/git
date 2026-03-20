require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo conectado"))
  .catch(err => console.log(err));

app.use("/auth", require("./src/routes/auth.routes"));
app.use("/appointments", require("./src/routes/appointment.routes"));

app.listen(3000, () => console.log("Servidor rodando"));

const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String
});

module.exports = mongoose.model("User", UserSchema);

const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);

  const user = await User.create({
    ...req.body,
    password: hash
  });

  res.json(user);
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(404).send("Usuário não encontrado");

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.status(401).send("Senha inválida");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.json({ token });
};

const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.status(401).send("Sem token");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(400).send("Token inválido");
  }
};

const mongoose = require("mongoose");

const Appointment = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  date: String,
  time: String,
  cep: String,
  address: String
});

module.exports = mongoose.model("Appointment", Appointment);

const Appointment = require("../models/Appointment");
const axios = require("axios");

exports.create = async (req, res) => {
  const { date, time, cep } = req.body;

  const exists = await Appointment.findOne({ date, time });
  if (exists) return res.status(400).send("Horário ocupado");

  // CEP
  const cepData = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

  const address = `${cepData.data.logradouro}, ${cepData.data.localidade}`;

  const appointment = await Appointment.create({
    ...req.body,
    userId: req.user.id,
    address
  });

  res.json(appointment);
};

exports.list = async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
};

exports.list = async (req, res) => {
  const { date } = req.query;

  let filter = {};
  if (date) filter.date = date;

  const data = await Appointment.find(filter);
  res.json(data);
};

if (user.role !== "secretario") {
  return res.status(403).send("Acesso negado");
}

