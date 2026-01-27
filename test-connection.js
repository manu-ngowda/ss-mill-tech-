require('dotenv').config();
const mongoose = require('mongoose');

// Force Node.js to use IPv4 for DNS resolution
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

console.log('Testing MongoDB Connection with IPv4 DNS...\n');
console.log('MongoDB URI:', process.env.MONGODB_URI ? 'Found' : 'NOT FOUND');

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.error('ERROR: MONGODB_URI not found in .env file');
    process.exit(1);
}

console.log('Attempting to connect...\n');

mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    family: 4, // Force IPv4
})
    .then(() => {
        console.log('✅ SUCCESS: MongoDB Connected!');
        console.log('Database:', mongoose.connection.db.databaseName);
        console.log('Host:', mongoose.connection.host);
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ FAILED: MongoDB Connection Error\n');
        console.error('Error Name:', err.name);
        console.error('Error Message:', err.message);
        console.error('Error Code:', err.code);

        if (err.code === 'ECONNREFUSED') {
            console.log('\n💡 Possible Solutions:');
            console.log('1. Check your internet connection');
            console.log('2. Check if you are behind a firewall or VPN');
            console.log('3. Try using Google DNS (8.8.8.8) or Cloudflare DNS (1.1.1.1)');
            console.log('4. Whitelist your IP address in MongoDB Atlas Network Access');
        }

        process.exit(1);
    });
