db = db.getSiblingDB('admin');
db.auth('admin', 'admin123');

// Create the ankercloud database and user
db = db.getSiblingDB('ankercloud');

db.createUser({
  user: 'admin',
  pwd: 'admin123',
  roles: [
    { role: 'readWrite', db: 'ankercloud' },
    { role: 'dbAdmin', db: 'ankercloud' }
  ]
});

print('✅ MongoDB initialized with admin user');
