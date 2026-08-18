const db = require("../models");
const User = db.users;

exports.getAllUsers = async () => {
  return await User.findAll();
};

exports.createUser = async (userData) => {
  console.log("Creating user with data:", userData); // Debugging line
  return await User.create(userData);
};

exports.updateUser = async (id, userData) => {
  return await User.update(userData, { where: { id } });
};

exports.deleteUser = async (id) => {
  return await User.destroy({ where: { id } });
};
