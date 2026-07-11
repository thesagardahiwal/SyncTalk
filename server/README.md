# SyncTalk - Backend API

The backend server for the SyncTalk application. It powers real-time messaging, user authentication, and data persistence using a robust Node.js and Socket.IO architecture.

## 🚀 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Real-time Engine**: [Socket.IO](https://socket.io/)
- **Authentication**: JSON Web Tokens (JWT)
- **Security & Logging**: Helmet, CORS, Morgan
- **Development**: nodemon, tsx

## 📋 Prerequisites

- Node.js (v18 or newer recommended)
- MongoDB (running locally on `mongodb://localhost:27017` or a MongoDB Atlas URI)

## 🛠 Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Copy the `.env.example` file to create your local `.env`:
   ```bash
   cp .env.example .env
   ```
   *Required Variables:*
   - `PORT`: The port your server runs on (default: `5001`)
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string for signing auth tokens

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   This will start the API on `http://localhost:5001` with hot-reloading powered by `nodemon` and `tsx`.

4. **Build for production (Optional):**
   ```bash
   npm run build
   npm start
   ```

## 🔌 API & Socket Architecture

### REST API
- **`POST /api/auth/login`**: Authenticate or create a user and return a JWT token.
- **`GET /api/messages`**: Fetch paginated historical chat messages.
- **`POST /api/messages`**: (Internal/Rest) Used to create new messages via HTTP.

### Socket.IO Events
The server uses token-based authentication for the socket connection.

- **`join`**: Subscribe to a specific room (e.g. `global_chat`).
- **`send-message`**: Client emits message text. Server saves it to MongoDB, populates sender details, and broadcasts a `new-message` event to the room.
- **`typing` & `stop-typing`**: Real-time broadcast to alert users when someone is typing.
- **`user-online` & `user-offline`**: Broadcasts presence state when sockets connect and disconnect.
