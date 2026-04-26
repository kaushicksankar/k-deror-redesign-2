require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const User = require('./models/User');
const { Order } = require('./models/Order');

const seedProducts = [
  {
    name: 'Modern Velvet Sofa',
    category: 'Living',
    price: 1299.99,
    description: 'A luxurious velvet sofa with minimalist lines, perfect for any modern living room.',
    images: ['https://lh3.googleusercontent.com/aida/ADBb0uhVLip1A6Ci4bkAQUok64ujRa0gEd77hFqGxKoZmM6bnkb8r7F-HWT_aZw1qYiUmatkmFeNigqmNGAuhIKDM0pmP-jjyCQdq08DCxmd4UbOkZsIPEDYCa2lVzf9YVN9IkFF2nrkP0Exl0mybdeiajtlYymCK4Pkvu1J9ocwICUGlYflUEwP5WAc7GgZMAbW3Bk5ceTnFH7bQqGlPxj54EpNLxIUN4Ijbyx30qNsgyfaM8nRI5aGj1sT73dN'],
    stock: 15,
    isFeatured: true,
    averageRating: 4.8,
    numReviews: 12
  },
  {
    name: 'Abstract Canvas Wallpaper',
    category: 'Wallpaper',
    price: 89.99,
    description: 'Textured canvas wallpaper featuring subtle abstract geometry to elevate your space.',
    images: ['https://lh3.googleusercontent.com/aida/ADBb0uhFXbLXYLpPEILEDyU0jfBhqV0tGf7RRUdfTfrrZ4Fmv3d0FHbjIosm-ZoYgda-lqXurZtWuScOQLeTBhAqWV_2Z4Ut6o1R9b7XRJcfPd5HqTK6eY5STAVUGUf5uC_yctA8mvsQVCxv5-OiXfFxiY_ObN4J_EujEeZ8I7z6n6TFfZET0caGXNrIcdcVc76YuBFkYRy4C3x-7KxfiF0xLG4IN7zksQtRLWJbc7JRplnBg_nJ60ssFKirK540'],
    stock: 50,
    isFeatured: false,
    averageRating: 4.5,
    numReviews: 8
  },
  {
    name: 'Oak Dining Table',
    category: 'Dining',
    price: 850.00,
    description: 'Solid oak dining table seating up to six. Features a natural finish and robust construction.',
    images: ['https://lh3.googleusercontent.com/aida/ADBb0ugy6Heb0_uWM8rRzd1A5qkzaV-Z2VTqnoqXeXYyMozgfE3nhk8AskNeYw6wVRB-Z82Gx_9HQbewKi17y0Ttr_FOddLb2chaeLZ97-PSUzQue6jxB_T5thEBngBB0mlgMejS46tCmEojf88vHGNuHVPM8cuqy78rXY17uiE8-ZOKFSFTGSTCAuGUOKXzXIH7Z4meHvuHGcep_YCf08QfZugTUya1CyisJRUac3pRBK6zcDYTBeV-1M8p6GTM'],
    stock: 5,
    isFeatured: true,
    averageRating: 5.0,
    numReviews: 3
  },
  {
    name: 'Ergonomic Office Chair',
    category: 'Office',
    price: 349.99,
    description: 'Fully adjustable ergonomic office chair with breathable mesh back and lumbar support.',
    images: ['https://lh3.googleusercontent.com/aida/ADBb0uiYN0M2X4gCWCAwEUBe_zuLZtYOWDsJuTiKMtdcQuRmFU2OtBxC3VTA1srv5RjZnblBY87_abrPAflzGAJYssr-3pw8BFjmyfzLMg2vd0sy7xdDGmDLpnX0FDuBdeGMat3GK11RvwDoUultgXlhCBaKzVUsaEyiRvVTkHy8lT77V-wA0aYihhXppqmyjQZJosVn6VGdoRSals9C0Cih-95Bs0XykOSft2pgOb9bd7DDMBHHU49WSCExFTGS'],
    stock: 20,
    isFeatured: false,
    averageRating: 4.2,
    numReviews: 24
  }
];

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    // Create an admin user for testing
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });

    console.log('Admin user created (admin@example.com / password123)');

    // Insert sample products
    await Product.insertMany(seedProducts);

    console.log('Sample products imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

importData();
