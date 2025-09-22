export default () => ({
  port: process.env.PORT,
  host: process.env.Host,
  database: {
    uri: process.env.MONGODB_URI,
  },
});
