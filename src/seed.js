import { initDb } from './db.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  const db = await initDb();
  console.log('Database initialized');

  // Clear existing data
  await db.run('DELETE FROM samples');
  await db.run('DELETE FROM secret_samples');
  await db.run('DELETE FROM users');

  // 10 Sample items for public APIs
  const samples = [
    { name: 'Apple', description: 'Fresh red apple', type: 'Fruit' },
    { name: 'Banana', description: 'Sweet yellow banana', type: 'Fruit' },
    { name: 'Carrot', description: 'Crunchy orange carrot', type: 'Vegetable' },
    { name: 'Donut', description: 'Glazed donut', type: 'Snack' },
    { name: 'Eggplant', description: 'Purple eggplant', type: 'Vegetable' },
    { name: 'Fries', description: 'Crispy French fries', type: 'Snack' },
    { name: 'Grape', description: 'Juicy purple grape', type: 'Fruit' },
    { name: 'Honey', description: 'Sweet natural honey', type: 'Sweetener' },
    { name: 'Ice Cream', description: 'Cold vanilla ice cream', type: 'Dessert' },
    { name: 'Juice', description: 'Freshly squeezed orange juice', type: 'Drink' }
  ];

  for (const sample of samples) {
    await db.run('INSERT INTO samples (name, description, type) VALUES (?, ?, ?)', 
      sample.name, sample.description, sample.type);
  }
  console.log('10 Sample items seeded');

  // Seed default user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const result = await db.run('INSERT INTO users (username, password) VALUES (?, ?)', 'testuser', hashedPassword);
  const userId = result.lastID;
  console.log('Default user seeded: testuser / password123');

  // 5 Secret samples for protected APIs
  const secretSamples = [
    { title: 'Top Secret Plan', content: 'Infiltrate the kitchen', owner_id: userId },
    { title: 'Confidential Recipe', content: 'Secret ingredient is love', owner_id: userId },
    { title: 'Hidden Treasure', content: 'Buried under the sofa', owner_id: userId },
    { title: 'Encrypted Message', content: 'Hello World!', owner_id: userId },
    { title: 'Classified Document', content: 'Project Phoenix details', owner_id: userId }
  ];

  for (const item of secretSamples) {
    await db.run('INSERT INTO secret_samples (title, content, owner_id) VALUES (?, ?, ?)', 
      item.title, item.content, item.owner_id);
  }
  console.log('5 Secret sample items seeded');

  console.log('Seeding completed successfully!');
  process.exit(0);
};

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
