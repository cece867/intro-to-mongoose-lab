
const Customer = require('./models/Customer');


mongoose.connect(uri);
 {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};


const newCustomer = new Customer({ name: 'Cindy', age: 28 });

newCustomer
  .save()
  .then(() => {
    console.log('✅ Customer created!');
    mongoose.connection.close();
  })
  .catch((err) => console.error(err));
const Customer = require('./models/Customer');


async function createCustomer() {
  const newCustomer = new Customer({ name: 'Alice', age: 30 });
  await newCustomer.save();
  console.log('Customer saved!');
}

createCustomer();
