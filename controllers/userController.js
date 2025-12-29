const supabase = require('../config/supabase');

exports.createUser = async (req, res) => {
  const { name, email } = req.body;

  const { data, error } = await supabase
    .from('users')
    .insert([{ name, email }])
    .select();

  if (error) return res.status(400).json(error);
  res.status(201).json(data);
};
