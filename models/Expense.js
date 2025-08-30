module.exports = (sequelize, DataTypes) => {
    const Expense = sequelize.define("Expense", {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
          min: 0.01,
          isDecimal: true
        }
      },
      description: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: {
          notEmpty: true,
          len: [1, 200]
        }
      },
      category: {
        type: DataTypes.ENUM('Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Other'),
        allowNull: false,
        defaultValue: 'Other'
      },
      date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      type: {
        type: DataTypes.ENUM('income', 'expense'),
        allowNull: false,
        defaultValue: 'expense'
      }
    }, {
      tableName: 'expenses',
      timestamps: true,
      underscored: true
    });
  
    return Expense;
  };
  