module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: './database/pets.sqlite'
    },
    useNullAsDefault: true,
    migrations: {
      directory: './database/migrations'
    }
  }
};
