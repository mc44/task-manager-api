const app = require('./app');
const { connectDB } = require('./config/db');

const port = Number(process.env.PORT) || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
      console.log(`Swagger UI: http://localhost:${port}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB', err.message);
    process.exit(1);
  });
