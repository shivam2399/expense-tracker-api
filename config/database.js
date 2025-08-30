module.exports = {
    HOST: "localhost",
    USER: "root",
    PASSWORD: "SDbuilds@2399", 
    DB: "expense_tracker",
    dialect: "mysql",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  };
  