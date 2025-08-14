-- Active: 1754935866824@@localhost@5432@fitmeal
INSERT INTO users (username, email, password)
VALUES ('vignesh', 'vignesh27012005@gmail.com', 'Vignesh@2701');

CREATE TABLE extrameals (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  meal_name TEXT NOT NULL,
  quantity TEXT NOT NULL,
  meal_type TEXT NOT NULL
);

SELECT * FROM extrameals;

