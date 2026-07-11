# SyncTalk - Mobile App

SyncTalk is a real-time chat application built with React Native and Expo. It provides a seamless, instant messaging experience with real-time updates for typing indicators, online status, and message delivery.

## 🚀 Tech Stack

- **Framework**: React Native with [Expo](https://expo.dev/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Real-time Communication**: [Socket.io-client](https://socket.io/)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Forms & Validation**: React Hook Form + Zod
- **Lists**: [@shopify/flash-list](https://shopify.github.io/flash-list/) for highly performant scrolling

## 📋 Prerequisites

- Node.js (v18 or newer recommended)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- iOS Simulator (Mac only) or Android Emulator (Android Studio)
- Expo Go app on your physical device (optional)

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
   *Note: Ensure `EXPO_PUBLIC_API_URL` and `EXPO_PUBLIC_SOCKET_URL` are set to your local machine's IP address on your Wi-Fi network (e.g., `http://192.168.x.x:5001`). Using `localhost` or `10.0.2.2` can cause connection issues across physical devices or certain emulators.*

3. **Start the development server:**
   ```bash
   npm start
   ```
   or to clear the bundler cache:
   ```bash
   npx expo start --clear
   ```

4. **Run the App:**
   - Press `i` to open in iOS Simulator.
   - Press `a` to open in Android Emulator.
   - Scan the QR code with your phone camera (iOS) or Expo Go app (Android) to test on a physical device.

## 📁 Project Structure

- `/app` - Expo Router file-based routing and screens (e.g., login, chat UI).
- `/components` - Reusable UI components (MessageComposer, ChatHeader, etc.).
- `/store` - Zustand state stores for global data (`chatStore`, `authStore`).
- `/services` - External communication logic (Axios setup in `api.ts`, Socket.IO setup in `socket.ts`).
- `/utils` - Helper utilities like local async storage wrappers.
