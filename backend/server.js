const express = require('express');
const cors = require('cors');
require('dotenv').config();

const restaurantRoutes = require('./routes/restaurants');
const reviewRoutes = require('./routes/reviews');
const { readJsonFile } = require('./utils/fileManager');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: '🍜 Restaurant Review API',
    version: '1.0.0',
    endpoints: {
      restaurants: '/api/restaurants',
      reviews: '/api/reviews',
      stats: '/api/stats'
    }
  });
});

app.use('/api/restaurants', restaurantRoutes);
app.use('/api/reviews', reviewRoutes);


app.get('/api/stats', async (req, res) => {
  try {
    // อ่านข้อมูลจากไฟล์
    const restaurants = await readJsonFile('./data/restaurants.json');
    const reviews = await readJsonFile('./data/reviews.json');

    // คำนวณจำนวนร้านและจำนวนรีวิว
    const totalRestaurants = restaurants.length;
    const totalReviews = reviews.length;

    // จัดกลุ่มรีวิวตามร้าน (restaurantId)
    const reviewsByRestaurant = {};
    for (const review of reviews) {
      if (!reviewsByRestaurant[review.restaurantId]) {
        reviewsByRestaurant[review.restaurantId] = [];
      }
      reviewsByRestaurant[review.restaurantId].push(review.rating);
    }

    // คำนวณค่าเฉลี่ยของแต่ละร้าน
    const restaurantRatings = restaurants.map((r) => {
      const ratings = reviewsByRestaurant[r.id] || [];
      const avg =
        ratings.length > 0
          ? ratings.reduce((sum, val) => sum + val, 0) / ratings.length
          : 0;
      return { ...r, averageRating: avg };
    });

    // ค่าเฉลี่ยรวมของร้านทั้งหมด (เฉพาะร้านที่มีรีวิว)
    const ratedRestaurants = restaurantRatings.filter((r) => r.averageRating > 0);
    const averageRating =
      ratedRestaurants.length > 0
        ? (
            ratedRestaurants.reduce((sum, r) => sum + r.averageRating, 0) /
            ratedRestaurants.length
          ).toFixed(1)
        : 0;

    // หา top 5 ร้านที่คะแนนเฉลี่ยสูงสุด
    const topRatedRestaurants = [...restaurantRatings]
      .sort((a, b) => b.averageRating - a.averageRating)
      .slice(0, 5)
      .map((r) => ({
        id: r.id,
        name: r.name,
        averageRating: Number(r.averageRating.toFixed(1)),
      }));

    // ส่งผลลัพธ์กลับ
    res.json({
      success: true,
      data: {
        totalRestaurants,
        totalReviews,
        averageRating: Number(averageRating),
        topRatedRestaurants,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการดึงสถิติ',
    });
  }
});
    
// 404 Handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
});