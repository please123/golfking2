const db = require('./database');

const courses = [
    {
        name: 'Sky 72 Golf Club',
        description: 'Premium public golf course near Incheon Airport.',
        location: 'Incheon, South Korea',
        image_url: 'https://via.placeholder.com/400x200?text=Sky+72'
    },
    {
        name: 'South Springs',
        description: 'Beautiful landscape and challenging course.',
        location: 'Icheon, South Korea',
        image_url: 'https://via.placeholder.com/400x200?text=South+Springs'
    },
    {
        name: 'Blackstone Icheon',
        description: 'Exclusive membership course.',
        location: 'Icheon, South Korea',
        image_url: 'https://via.placeholder.com/400x200?text=Blackstone'
    }
];

db.serialize(() => {
    // Ensure table exists
    db.run(`CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    location TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

    const stmt = db.prepare("INSERT INTO courses (name, description, location, image_url) VALUES (?, ?, ?, ?)");
    courses.forEach(course => {
        stmt.run(course.name, course.description, course.location, course.image_url);
    });
    stmt.finalize();
    console.log('Seeding complete.');
});
