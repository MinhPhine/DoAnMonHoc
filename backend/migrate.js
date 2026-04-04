/**
 * Script cập nhật dữ liệu cũ trong MongoDB sau khi đổi schema
 * Chạy: node migrate.js
 */
require('dotenv').config();
const mongoose = require('mongoose');

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital_curator';

async function migrate() {
  await mongoose.connect(mongoURI);
  console.log('✅ Connected to MongoDB');

  const db = mongoose.connection.db;

  // 1. Article: isPublished → status
  const articleResult = await db.collection('articles').updateMany(
    { status: { $exists: false } },
    [
      {
        $set: {
          status: {
            $cond: {
              if: { $eq: ['$isPublished', true] },
              then: 'published',
              else: 'draft'
            }
          },
          views: { $ifNull: ['$views', 0] }
        }
      }
    ]
  );
  console.log(`📝 Articles updated: ${articleResult.modifiedCount}`);

  // 2. Product: title → name (nếu có field title nhưng không có name)
  const productResult = await db.collection('products').updateMany(
    { name: { $exists: false }, title: { $exists: true } },
    [
      {
        $set: {
          name: '$title',
          brand: { $ifNull: ['$brand', ''] },
          rating: { $ifNull: ['$rating', 0] },
          discountPrice: { $ifNull: ['$discountPrice', 0] }
        }
      }
    ]
  );
  console.log(`🛍️  Products updated: ${productResult.modifiedCount}`);

  // 3. Order: totalAmount → totalPrice
  const orderResult = await db.collection('orders').updateMany(
    { totalPrice: { $exists: false }, totalAmount: { $exists: true } },
    [
      {
        $set: {
          totalPrice: '$totalAmount',
          isPaid: { $ifNull: ['$isPaid', false] },
          paymentMethod: { $ifNull: ['$paymentMethod', 'cod'] }
        }
      }
    ]
  );
  console.log(`📦 Orders updated: ${orderResult.modifiedCount}`);

  // 4. Video: thêm các field mặc định nếu thiếu
  const videoResult = await db.collection('videos').updateMany(
    { status: { $exists: false } },
    {
      $set: {
        status: 'published',
        views: 0
      }
    }
  );
  console.log(`🎬 Videos updated: ${videoResult.modifiedCount}`);

  // 5. SystemLog: thêm module & ipAddress nếu thiếu
  const logResult = await db.collection('systemlogs').updateMany(
    { module: { $exists: false } },
    {
      $set: {
        module: '',
        ipAddress: ''
      }
    }
  );
  console.log(`📋 SystemLogs updated: ${logResult.modifiedCount}`);

  // 6. Cart: quantity → qty
  const cartResult = await db.collection('carts').updateMany(
    {},
    [
      {
        $set: {
          items: {
            $map: {
              input: '$items',
              as: 'item',
              in: {
                product: '$$item.product',
                qty: { $ifNull: ['$$item.qty', { $ifNull: ['$$item.quantity', 1] }] },
                _id: '$$item._id'
              }
            }
          }
        }
      }
    ]
  );
  console.log(`🛒 Carts updated: ${cartResult.modifiedCount}`);

  console.log('\n✅ Migration hoàn tất!');
  await mongoose.disconnect();
}

migrate().catch(err => {
  console.error('❌ Migration lỗi:', err);
  process.exit(1);
});
