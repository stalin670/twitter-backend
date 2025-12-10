# Twitter Backend API

A scalable backend service for a Twitter-like social media platform.  
Provides secure authentication, tweet creation, like/dislike functionality, and explore/trending APIs, built with Node.js, Express, and MongoDB.

## 🛠 Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JWT](https://jwt.io/) + HTTP-only cookies
- **Password Hashing**: [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- **Environment Variables**: [dotenv](https://www.npmjs.com/package/dotenv)
- **Deployment**: (e.g. Render, Railway, VPS) – configurable

## 🔗 Base URL / Live API

- Local development: `http://localhost:9000`
- Production : 

## ✨ Features

- **User Authentication**
  - Signup & Login with email and password
  - Secure password hashing using `bcryptjs`
  - JWT-based authentication stored in HTTP-only cookies

- **Tweet Management**
  - Create new tweets (with character limit, e.g. 280)
  - Fetch all tweets
  - Fetch tweets by specific user
  - Soft separation of public feed vs user feed (can extend)

- **Like / Dislike Tweets**
  - Toggle like/dislike on any tweet
  - Each like is stored against the authenticated user
  - Prevents duplicate likes using MongoDB operators

- **Explore / Trending Tweets**
  - Get top 10 most liked tweets
  - Sorted by likes count (and `createdAt` as tie-breaker)

- **Protected Routes**
  - Middleware (`verifyToken`) to guard authenticated endpoints
  - Automatically decodes JWT and attaches `req.user` (user id)

- **Clean Architecture**
  - Separate folders for controllers, routes, models, and middleware
  - Easy to extend with comments, retweets, followers, etc.

## 📂 Project Structure

```bash
backend/
├── controllers/
|   ├── authController.js        # Signup, login, logout
│   ├── userController.js        # getUser, update, delete, follow / Unfollow
│   └── tweetController.js       # Tweet CRUD, like/dislike, explore
│
├── models/
│   ├── User.js                  # User schema
│   └── Tweet.js                 # Tweet schema
│
├── routes/
│   ├── authRoutes.js            # /auth endpoints
|   ├── userRoutes.js            # /user endpoints
│   └── tweetRoutes.js           # /tweets endpoints
│
├── middleware/
│   └── verifyToken.js           # JWT verification & req.user
│
├── config/
│   └── db.js                    # MongoDB connection helper
│
├── .env                         # environment variables
├── .gitignore                   # Ignored files and directories
├── package.json                 # Project dependencies & scripts
└── server.js                    # Entry point for Express app
```

## 💻 Database Schema

### Users Table
- **name**: User's full name
- **email**: User's email address
- **profilePic**: Optional profile picture URL
- **following**: List of following the other users
- **follower**: List of followers the other users
- **Discription**: Biography of user on profile 

### Tweet Table
- **user id**: userid of the user who tweet
- **content**: Tweet content
- **tweetid**: Tweet Id

## 💻 How to Run Locally

### Step 1: Clone the repository
```bash
git clone https://github.com/yourusername/twitter-backend.git
```

## 👥 Contributing

Contributions are welcome! If you'd like to improve Intervu or fix any bugs, please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature-branch`)
5. Open a pull request

## 📞 Contact

For any questions or suggestions, please reach out to [ydamit5840@gmail.com](mailto:ydamit5840@gmail.com).
