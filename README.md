# Peacekeeper MVP

Peacekeeper is a couples game where two AI kids argue and the parents solve it together.

## Project Structure

- `/app`: React Native app (Expo + TypeScript)
- `/server`: Node.js backend (TypeScript + Express + Zod)

## Prerequisites (Windows/Mac/Linux)

1.  **Node.js**: Install Node.js (v18+ recommended) from [nodejs.org](https://nodejs.org/).
2.  **Package Manager**: `npm` comes with Node.js.
3.  **Expo Go**: Install the Expo Go app on your iOS or Android device.

## Setup Instructions

### 1. Server Setup

1.  Open a terminal in the `server` directory.
    ```bash
    cd server
    ```
2.  Install dependencies.
    ```bash
    npm install
    ```
3.  Create a `.env` file from the example.
    ```bash
    cp .env.example .env
    ```
4.  (Optional) Add your OpenAI API key to `.env` for real AI responses. If left blank, the server will use a mock mode for testing.
5.  Start the server.
    ```bash
    npm run dev
    ```
    The server runs on `http://localhost:3000` by default.

### 2. App Setup

1.  Open a new terminal in the `app` directory.
    ```bash
    cd app
    ```
2.  Install dependencies.
    ```bash
    npm install
    ```
3.  **Important configuration for Windows/Physical Device**:
    - Open `app/src/api.ts`.
    - Change `API_URL` to your computer's local IP address (e.g., `http://192.168.1.X:3000`). `localhost` will not work on a physical phone.
    - For Android Emulator, use `http://10.0.2.2:3000`.

4.  Start the Expo app.
    ```bash
    npm start
    ```
5.  Scan the QR code with the Expo Go app on your phone (Android) or Camera app (iOS).

## iOS Build (EAS)

To build for iOS without a Mac:

1.  Install EAS CLI: `npm install -g eas-cli`
2.  Log in to your Expo account: `eas login`
3.  Configure the project: `eas build:configure`
4.  Run the build command:
    ```bash
    eas build -p ios
    ```
    You will need a paid Apple Developer account ($99/year) to provision the app for TestFlight or the App Store.

## Features

- **Onboarding**: Create profiles for parents and kids.
- **Episode**: Chat-style interface with AI-generated conflicts.
- **Scoring**: Evaluation of parenting choices (Empathy, Fairness, etc.).
- **Sharing**: Share results via system share sheet.
- **Offline/Mock Mode**: Works without an API key for demonstration.
