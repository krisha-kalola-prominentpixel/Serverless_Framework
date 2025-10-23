import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('User', 'postgres', 'newpassword', {
  host: 'localhost',
  dialect: 'postgres',
});