const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1/test', {useNewUrlParser: true, useUnifiedTopology: true})
  .catch(err => console.error('connection error:', err.message));

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  // we're connected!
});

const fruitSchema = new mongoose.Schema({
  name: String
});

const Fruit = mongoose.model('Fruit', fruitSchema);

const apple = new Fruit({ name: 'apple' });
console.log(apple.name); // 'apple'