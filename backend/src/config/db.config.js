module.exports = {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "Moujhuri1@",
  DB: "crud_db_mean",
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
