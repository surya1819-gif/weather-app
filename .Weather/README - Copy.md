# 🌦️ Weather-Now App

A **modern, responsive React weather application** that displays **real-time weather data** (temperature, humidity, wind speed, and weather condition) for any city worldwide.  
It automatically changes the **weather icon** (sunny, rainy, cloudy, snowy, drizzle, etc.) according to the live weather condition.

---

## 🚀 Features

✅ **Live weather updates** using the free **OpenWeatherMap API**  
✅ **Dynamic weather icons** that change based on current conditions  
✅ **Search by city name** instantly  
✅ **Minimal and elegant UI** with a gradient background  
✅ **Responsive and compact design**  
✅ **Fast, lightweight, and fully free (no paid API keys required)**  

---

## 🧩 Tech Stack

- ⚛️ **React.js** – Frontend framework  
- 🎨 **CSS3 (Flexbox + Gradients)** – Styling and layout  
- 🌍 **OpenWeatherMap API** – Free weather data source  
- 🧠 **JavaScript (ES6)** – App logic and data handling  

---

## 📂 Project Structure

```
weather-now/
│
├── public/
│   ├── index.html
│
├── src/
│   ├── assets/
│   │   ├── clear-sky.png
│   │   ├── drizzle.png
│   │   ├── humidity.png
│   │   ├── rainy-day.png
│   │   ├── snow.png
│   │   ├── sunny.png
│   │   ├── wind.png
│   │   └── search.png
│   │
│   ├── components/
│   │   └── Weather.jsx
│   │
│   ├── Weather.css
│   └── main.jsx
│
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

Follow these simple steps to run the project locally 👇

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/weather-now.git
```

### 2️⃣ Install Dependencies
```bash
cd weather-now
npm install
```

### 3️⃣ Add API Key (Free)
Create a `.env` file in the root folder and add your free OpenWeatherMap key:
```
VITE_API_KEY=your_openweather_api_key
```

You can get one here: [OpenWeatherMap - Free API Key](https://openweathermap.org/api)

### 4️⃣ Start the App
```bash
npm run dev
```
Then open **http://localhost:5173/** in your browser.

---

## 🌈 How It Works

1. The user enters a city name in the search bar.  
2. The app calls OpenWeatherMap API to fetch:
   - Temperature  
   - Humidity  
   - Wind speed  
   - Weather condition (Clear, Rain, Snow, Drizzle, etc.)  
3. Based on the condition, the app displays the correct weather icon automatically.  

---

## 🖼️ Preview

| Clear Sky | Rainy | Snow |
|------------|-------|------|
| ☀️ | 🌧️ | ❄️ |

---

## ✨ Future Enhancements
- 🌍 Auto-detect user’s location
- 🕒 Add date/time display
- 🔄 Save last searched city in local storage
- 🌡️ Option for °C / °F toggle

---

## 🧑‍💻 Author
**Surya Narayana Allada**  
💼 React & Frontend Developer  
📧 [your-email@example.com]  
🌐 [https://github.com/suryanarayana-allada]
