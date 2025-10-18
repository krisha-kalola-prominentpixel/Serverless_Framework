import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('localdb', 'postgres', 'password', {
  host: 'localhost',
  dialect: 'postgres',
});

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
};
