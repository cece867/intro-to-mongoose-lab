require('dotenv').config();
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch(err => console.error('❌ Connection error:', err)); //chat gpt

require('dotenv').config();
const prompt = require('prompt-sync')({ sigint: true });
const Customer = require('./models/Customer');


mongoose.connect(process.env.MONGODB_URI)
  .then(() => mainMenu())
  .catch(err => console.error('❌ Connection error:', err));

// Main menu
async function mainMenu() {
  console.log('\n=== Welcome to the CRM App ===\n');

  let exit = false;

  while (!exit) {
    console.log('Choose an action:');
    console.log('1. Create Customer');
    console.log('2. View Customers');
    console.log('3. Update Customer');
    console.log('4. Delete Customer');
    console.log('5. Quit');

    const choice = prompt('Enter the number of your choice: ');

    switch (choice) {
      case '1':
        await createCustomer();
        break;
      case '2':
        await viewCustomers();
        break;
      case '3':
        await updateCustomer();
        break;
      case '4':
        await deleteCustomer();
        break;
      case '5':
        exit = true;
        console.log('Goodbye!');
        mongoose.disconnect();
        break;
      default:
        console.log('Invalid choice, please enter 1-5.');
    }
  }
}

// CRUD functions (same as before)
async function createCustomer() {
  const name = prompt('Enter customer name: ');
  const age = parseInt(prompt('Enter customer age: '), 10);

  const customer = new Customer({ name, age });
  await customer.save();
  console.log('✅ Customer created!');
}

async function viewCustomers() {
  const customers = await Customer.find();
  console.log('\n--- Customers ---');
  customers.forEach(c => console.log(`ID: ${c._id} | Name: ${c.name} | Age: ${c.age}`));
  console.log('----------------\n');
}

async function updateCustomer() {
  await viewCustomers();
  const id = prompt('Enter the ID of the customer to update: ');
  const customer = await Customer.findById(id);
  if (!customer) return console.log('Customer not found.');

  const name = prompt(`Enter new name (${customer.name}): `) || customer.name;
  const ageInput = prompt(`Enter new age (${customer.age}): `);
  const age = ageInput ? parseInt(ageInput, 10) : customer.age;

  customer.name = name;
  customer.age = age;
  await customer.save();
  console.log('✅ Customer updated!');
}

async function deleteCustomer() {
  await viewCustomers();
  const id = prompt('Enter the ID of the customer to delete: ');
  const customer = await Customer.findById(id);
  if (!customer) return console.log('Customer not found.');

  await Customer.findByIdAndDelete(id);
  console.log('✅ Customer deleted!');
}
