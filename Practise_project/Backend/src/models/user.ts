import { DataTypes } from 'sequelize';
import { sequelize } from '../db';

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: true },
  age: { type: DataTypes.INTEGER, allowNull: true },
  gender: { type: DataTypes.STRING, allowNull: true }
}, {
  tableName: 'userdata', 
  timestamps: false,     
  freezeTableName: true   
});

export default User;
