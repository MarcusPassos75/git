const weatherService = require("../services/weather.service");

exports.create = async (req, res) => {
  const { date, time, cep } = req.body;

  const exists = await Appointment.findOne({ date, time });
  if (exists) return res.status(400).send("Horário ocupado");

  const cepData = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

  const weatherAlert = await weatherService.getRainForecast(date);

  const appointment = await Appointment.create({
    ...req.body,
    userId: req.user.id,
    address: cepData.data.logradouro,
    weather: weatherAlert
  });

  res.json(appointment);
};
