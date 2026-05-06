# 🎲 Random Number Generator (React)

## 📌 Overview

This is a simple Random Number Generator built using React. The app demonstrates core React concepts such as state management, event handling, and conditional rendering. Initially, the app displays a default value, and upon clicking the button, it generates a random number dynamically.

## 🚀 Features

* Generates a random number on button click
* Uses React `useState` for state management
* Implements conditional rendering before and after generating the number
* Clean and minimal UI
* Beginner-friendly project for understanding React basics

## 🛠️ Technologies Used

* React JS
* JavaScript (ES6+)
* HTML5
* CSS3

## ⚙️ How It Works

* The app initializes a state variable with a default value of `0` using the `useState` hook.
* Before clicking the button, a placeholder or initial state is displayed.
* When the button is clicked, a function is triggered that generates a random number using `Math.random()`.
* The generated number updates the state, and the UI re-renders automatically to display the new value.

## 📂 Project Structure

```
src/
 ├── App.js
 ├── index.js
 ├── styles.css
```

## ▶️ Getting Started

### 1. Clone the repository

```
git clone https://github.com/your-username/random-number-generator.git
```

### 2. Navigate to the project folder

```
cd random-number-generator
```

### 3. Install dependencies

```
npm install
```

### 4. Run the application

```
npm start
```

The app will run locally at:

```
http://localhost:3000
```

## 📸 Usage

* Open the app in your browser
* Click the "Generate Number" button
* A random number will be displayed instantly

## 💡 Learning Outcomes

* Understanding React state (`useState`)
* Handling button click events
* Conditional rendering in React
* Updating UI dynamically based on state

## 🔮 Future Improvements

* Add range selection (min/max values)
* Add animation when number changes
* Improve UI with better styling
* Add history of generated numbers

## 📄 License

This project is open-source and available under the MIT License.
