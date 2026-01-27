const mongoose = require('mongoose');

// Replace with your actual connection string
const uri = 'mongodb+srv://manungowda373_db_user:qbGZNygzx57rIow1@cluster0.acev3h1.mongodb.net/ssmilltech?appName=Cluster0'
console.log('🔌 Testing MongoDB Atlas connection...');
console.log('🌐 Cluster:', 'cluster-m.sk6pm8e.mongodb.net');

mongoose.connect(uri, {
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('✅ MongoDB Atlas Connected Successfully!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Connection Failed!');
    console.error('Error:', err.message);
    console.error('Code:', err.code);

    if (err.message.includes('querySrv')) {
      console.log('\n💡 Solutions:');
      console.log('1. Check if cluster URL is correct in Atlas');
      console.log('2. Verify network access allows your IP (0.0.0.0/0)');
      console.log('3. Check your internet connection');
      console.log('4. Try using a different network/WiFi');
    }

    if (err.message.includes('authentication')) {
      console.log('\n💡 Solution: Check your username and password');
    }
  });