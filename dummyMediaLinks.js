const mysql = require('mysql2');

// Create a connection to the database
const db = mysql.createConnection({
  host: 'localhost',  // Replace with your database host
  user: 'root',       // Replace with your database user
  password: '',       // Replace with your database password
  database: 'main_website'  // Replace with your database name
});

// The social media links to insert
const socialLinks = [
  { ar_title: 'فيسبوك', en_title: 'Facebook', icon_name: 'FaFacebook', href: 'https://www.facebook.com/profile.php?id=61564673294374&mibextid=ZbWKwL' },
  { ar_title: 'تويتر', en_title: 'Twitter', icon_name: 'FaTwitter', href: 'https://twitter.com/Beta_Cortex' },
  { ar_title: 'انستجرام', en_title: 'Instagram', icon_name: 'FaInstagram', href: 'https://www.instagram.com/beta.cortex?igsh=dXl4ZW9nZWlsejFp' },
  { ar_title: 'واتساب', en_title: 'WhatsApp', icon_name: 'FaWhatsapp', href: 'https://wa.me/963937094356' },
  { ar_title: 'تيليجرام', en_title: 'Telegram', icon_name: 'FaTelegram', href: 'https://t.me/betacortex' }
];

// Insert social media links into the database
const insertLinks = async () => {
  try {
    for (const link of socialLinks) {
      const { ar_title, en_title, icon_name, href } = link;
      
      // SQL query to insert the link
      const sql = `INSERT INTO social_media_links (ar_title, en_title, icon_name, href) VALUES (?, ?, ?, ?)`;
      
      // Execute the query with values
      await db.promise().query(sql, [ar_title, en_title, icon_name, href]);
      console.log(`Inserted: ${en_title}`);
    }

    console.log('All social media links have been inserted successfully.');
    db.end(); // Close the database connection

  } catch (error) {
    console.error('Error inserting social media links:', error);
    db.end(); // Close the database connection on error
  }
};

// Run the insertion
insertLinks();
