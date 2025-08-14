#  FitMeal Partner

A user-friendly React + TypeScript web application for fitness-focused individuals to **plan**, **track**, and **monitor** their diet and meals. The app includes secure **login/register**, a detailed **dashboard**, extra meal logging, and personalized meal recommendations.

---

## Features

-  User Authentication (Login / Register)
-  Smart Diet Recommendations
-  Meal Logging with Calendar
-  Calorie Meter
-  Recommended Meals Carousel
-  Profile Overview with Fitness Goals
-  Persistent Login using `localStorage`

---

## Tech Stack

| Tech         | Description                      |
|--------------|----------------------------------|
| React        | Frontend Framework               |
| TypeScript   | Type Safety                      |
| React Router | Routing                          |
| CSS Modules  | Styling                          |
| Express.js   | Backend Server                   |
| JSON Server / PostgreSQL | For persistent meal data|

---

## Install dependencies

    npm install
    npm install -g json-server
    json-server --watch db.json --port 5000

## Project Environment Details

| Technology   | Version       |
|--------------|---------------|
| React        | 18.2.0        |
| Node.js      | 18.16.0       |
| npm          | 9.6.0         |

> **Note:**  
> - React version shown here is based on your `package.json` dependencies or can be found using `npm list react`.  
> - Node.js and npm versions depend on your installed runtime environment, check via `node -v` and `npm -v`.


### How to Use

### Register/Login

- Navigate to `/register` and create your account.
- Login via `/`.

###  Dashboard

- View meal recommendations based on time (Breakfast, Lunch, Dinner, Snacks).
- Add your own extra meals using the popup form.
- Check your current calorie intake vs your daily goal.

---

##  Authentication Handling

- On successful login, the app sets:
  ```ts
  localStorage.setItem('isLoggedIn', 'true');
  ```

### Start the development server

    npm start
