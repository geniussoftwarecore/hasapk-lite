import { Pool } from '@neondatabase/serverless';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const seedData = async () => {
  try {
    console.log('Seeding database with sample data...');
    
    // Insert sample customers
    const customers = [
      {
        name: 'شركة التقنية المتطورة',
        email: 'info@techcompany.sa',
        phone: '+966501234567',
        address: 'الرياض، حي العليا، شارع الملك فهد',
        tax_number: '300012345600003'
      },
      {
        name: 'مؤسسة النجاح التجارية', 
        email: 'sales@alnajah.com',
        phone: '+966502345678',
        address: 'جدة، حي الحمراء، طريق الكورنيش',
        tax_number: '300023456700003'
      },
      {
        name: 'شركة الابتكار للحلول',
        email: 'contact@innovation.sa', 
        phone: '+966503456789',
        address: 'الدمام، حي الفيصلية، شارع الأمير محمد',
        tax_number: '300034567800003'
      }
    ];

    for (const customer of customers) {
      await pool.query(`
        INSERT INTO customers (name, email, phone, address, tax_number) 
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT DO NOTHING
      `, [customer.name, customer.email, customer.phone, customer.address, customer.tax_number]);
    }

    // Insert sample products
    const products = [
      {
        name: 'لابتوب ديل انسبيرون',
        sku: 'LP001', 
        category: 'الكترونيات',
        price: '2999.00',
        stock: 15,
        min_stock: 5
      },
      {
        name: 'طابعة HP ليزر',
        sku: 'PR001',
        category: 'مكتبية', 
        price: '899.00',
        stock: 8,
        min_stock: 3
      },
      {
        name: 'شاشة سامسونج 27 بوصة',
        sku: 'MN001',
        category: 'الكترونيات',
        price: '1299.00', 
        stock: 12,
        min_stock: 4
      },
      {
        name: 'لوحة مفاتيح لاسلكية',
        sku: 'KB001',
        category: 'ملحقات',
        price: '199.00',
        stock: 25,
        min_stock: 10
      },
      {
        name: 'ماوس ليزر عالي الدقة',
        sku: 'MS001',
        category: 'ملحقات', 
        price: '149.00',
        stock: 2,
        min_stock: 5
      }
    ];

    for (const product of products) {
      await pool.query(`
        INSERT INTO products (name, sku, category, price, stock, min_stock)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (sku) DO NOTHING
      `, [product.name, product.sku, product.category, product.price, product.stock, product.min_stock]);
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await pool.end();
  }
};

seedData();
