# What Should I Eat? 🍽️ (Gemini AI Lunch Decider)

Staring into the fridge completely unable to decide what to eat? This is a full-stack web application that takes whatever ingredients you have on hand and uses Google's Gemini 2.5 Flash model to make the executive lunch decision for you!

This project was initially made as a gift for your boyfriend.

## Features
- **Custom AI Persona**: Powered by a system prompt that turns Gemini into an enthusiastic, opinionated, and highly decisive lunch advisor.
- **Surprise Me Mode**: Adds a wildcard restriction choosing a random global cuisine to challenge your cooking skills.
- **Frontend Validation**: Prevents blank or duplicate API requests to protect server bandwidth and API quotas.
- **Secure Backend Server**: Built with an Express gateway that keeps secret API credentials locked safely on the server-side.

## Tech Stack
- **Frontend**: HTML5, CSS3, Client-side JavaScript
- **Backend**: Node.js, Express web framework
- **AI Integration**: Google Gen AI SDK (`@google/genai`)
- **Model**: `gemini-2.5-flash`

## Installation & Setup

To run this project locally on your machine, follow these steps:

### 1. Clone the Repository
Clone this repository to your local machine:
```bash
git clone https://github.com/your-username/lunch-decider.git
cd lunch-decider
```

### 2. Install Dependencies
Install the Node.js packages configured in package.json:
```bash
npm install
```

### 3. Configure Your Environment Variables
Create a `.env` file in the root directory:
```bash
touch .env
```

Open the `.env` file and insert your Google Gemini API key:
```text
GEMINI_API_KEY=your_actual_api_key_here
```

*(Note: Your `.env` file is excluded from Git commits via `.gitignore` to keep your credentials secure).*

### 4. Start the Application
Launch the Express backend server:
```bash
node server.js
```

### 5. Open in Browser
Open your web browser and navigate to:
[http://localhost:3000](http://localhost:3000)

## Deploying to Vercel
This project is fully optimized to deploy as a Serverless Function on Vercel.
1. Ensure your `vercel.json` configuration file is in the root directory.
2. Add your secure environment variable `GEMINI_API_KEY` in the Vercel Dashboard.
3. Run `vercel --prod` to push your build live!
