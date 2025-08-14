import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardPage.css';

import mealDataJson from '../data/mealData.json';
import dietData from '../data/dietData.json';

import TitleLogo from '../Assets/images/TitleLogo.png';
import Dashboardprofile from '../Assets/images/Dashboardprofile.png';
import Calender from '../Assets/images/Calender.png';
import Apple from '../Assets/images/Apple.png';
import GlassMilk from '../Assets/images/Glass of Milk.png';
import Bread from '../Assets/images/Bread.png';
import CalorieMeter from '../Assets/images/CalorieMeter.png';
import Rice from '../Assets/images/Rice.png';
import Chicken from '../Assets/images/Chicken.png';
import Salad from '../Assets/images/Salad.png';
import Idli from '../Assets/images/Idli.png';
import Soup from '../Assets/images/Soup.png';
import Noodles from '../Assets/images/Noodles.png';

import Fruits from '../Assets/images/Fruits.png';
import Vegetables from '../Assets/images/Vegetables.png';
import Smoothie from '../Assets/images/Smoothie.png';
import GrilledChicken from '../Assets/images/GrilledChicken.png';
import Oatmeal from '../Assets/images/Oatmeal.png';
import AvocadoToast from '../Assets/images/AvocadoToast.png';
import Yogurt from '../Assets/images/Yogurt.png';
import GreenJuice from '../Assets/images/GreenJuice.png';
import Sushi from '../Assets/images/Sushi.png';
import ProteinBowl from '../Assets/images/ProteinBowl.png';
import RiceBowl from '../Assets/images/RiceBowl.png';
import Nuts from '../Assets/images/Nuts.png';
import ChiaPudding from '../Assets/images/ChiaPudding.png';
import DetoxWater from '../Assets/images/DetoxWater.png';
import HealthyWrap from '../Assets/images/HealthyWrap.png';
import Tofu from '../Assets/images/Tofu.png';
import Kale from '../Assets/images/Kale.png';
import Broccoli from '../Assets/images/Broccoli.png';
import BrownRice from '../Assets/images/BrownRice.png';
import Beans from '../Assets/images/Beans.png';
import Quinoa from '../Assets/images/Quinoa.png';
import Zucchini from '../Assets/images/Zucchini.png';
import Lentils from '../Assets/images/Lentils.png';

const imageMap: Record<string, string> = {
  'Salad': Salad,
  'Fruits': Fruits,
  'Vegetables': Vegetables,
  'Smoothie': Smoothie,
  'Grilled Chicken': GrilledChicken,
  'Oatmeal': Oatmeal,
  'Avocado Toast': AvocadoToast,
  'Yogurt': Yogurt,
  'Green Juice': GreenJuice,
  'Sushi': Sushi,
  'Protein Bowl': ProteinBowl,
  'Rice Bowl': RiceBowl,
  'Nuts': Nuts,
  'Chia Pudding': ChiaPudding,
  'Detox Water': DetoxWater,
  'Healthy Wrap': HealthyWrap,
  'Soup': Soup,
  'Tofu': Tofu,
  'Kale': Kale,
  'Broccoli': Broccoli,
  'Brown Rice': BrownRice,
  'Beans': Beans,
  'Quinoa': Quinoa,
  'Zucchini': Zucchini,
  'Lentils': Lentils,
};

const imageMapMealType: Record<string, string> = {
  'Apple.png': Apple,
  'Glass of Milk.png': GlassMilk,
  'Bread.png': Bread,
  'Rice.png': Rice,
  'Chicken.png': Chicken,
  'Salad.png': Salad,
  'Idli.png': Idli,
  'Soup.png': Soup,
  'Noodles.png': Noodles,
};

interface Meal {
  date: string;
  mealName: string;
  quantity: string;
  mealType: string;
}

type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';

const DietCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = 5;
  const totalSlides = Math.ceil(dietData.length / itemsPerSlide);

  const nextSlide = () => {
    if (currentIndex < totalSlides - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const getVisibleItems = () => {
    const start = currentIndex * itemsPerSlide;
    return dietData.slice(start, start + itemsPerSlide);
  };

  return (
    <div className="carousel-container">
      <h2>Healthy Benefits</h2>
      <div className="carousel-wrapper">
        <button className="nav-button" onClick={prevSlide}>{'<'}</button>
        <div className="carousel">
          {getVisibleItems().map((item, index) => (
            <div key={index} className="carousel-item">
              <img src={imageMap[item.name]} alt={item.name} />
              <h4>{item.name}</h4>
            </div>
          ))}
        </div>
        <button className="nav-button" onClick={nextSlide}>{'>'}</button>
      </div>
      <div className="dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <span
            key={index}
            className={`dot ${currentIndex === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

const Profile: React.FC = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      className="profile-container"
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      <img
        src={ Dashboardprofile }
        alt="Profile"
        className="profile-image"
      />
      {showDetails && (
        <div className="profile-details">
          <p>Name: Vignesh</p>
          <p>Scope: Loss Weight</p>
          <p>Height: 5.8 | Weight: 65 kgs</p>
          <p>Eating Habit: Non veg </p>
          <p>Target: Reduce a Weight in 58 kgs </p>
        </div>
      )}
    </div>
  );
};

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  const [showPopup, setShowPopup] = useState(false);
  const [date, setDate] = useState('');
  const [mealName, setMealName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [mealType, setMealType] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<MealType>('Breakfast');

  const handleMealClick = (meal: MealType) => {
    setSelectedMeal(meal);
  };

  const recommendedItems = mealDataJson[selectedMeal].map(item => ({
    name: item.name,
    image: imageMapMealType[item.image]
  }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mealData: Meal = { date, mealName, quantity, mealType };

    try {
      const response = await fetch('http://localhost:5000/add-meal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mealData),
      });

      if (response.ok) {
        setMeals(prevMeals => {
          const updatedMeals = [mealData, ...prevMeals];
          return updatedMeals.slice(0, 4);
        });
        setDate('');
        setMealName('');
        setQuantity('');
        setMealType('');
        setShowPopup(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Try again.');
    }
  };

  return (
    <div className="DashBoard-Container">
      <div className="DashBoard-Sidebar">
        <img src={TitleLogo} alt="Logo" />
        <h4>FitMeal Partner</h4>
        <ul className="Sidebar-Content">
          <li>Home</li>
          <li>About Us</li>
          <li>Category</li>
          <li>Blog</li>
          <li>Profile</li>
        </ul>
        <button onClick={handleLogout} className="Sidebar-Signout">Signout</button>
      </div>

      <section className="Total-Dashboard">
        <div className="Dashboard-Navbar">
          <div className="Dashboard-Title">
            <h4>Your Diet Planner</h4>
          </div>
          <div className="Extra-Meal-Button">
            <div className="Extra-Meal-Content">
              <button onClick={() => setShowPopup(true)}>Add Your Extra Meal</button>
            </div>
            <div className="Dashboard-Profile">
              <Profile />
            </div>
          </div>
        </div>

        <div className="Diet-Section">
          <div className="Diet-Chat">
            <div className="Calender-Today">
              <img src={Calender} alt="Calendar" />
              <h3>Today</h3>
            </div>

            <ul className="Food-Timing">
              {(['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as MealType[]).map((meal) => (
                <li key={meal} onClick={() => handleMealClick(meal)}>{meal}</li>
              ))}
            </ul>
          </div>

          <div className="Diet-Chat-Recommanded">
            <div className="Diet-Recommanded">
              <h3>Diet Chart Recommended</h3>
            </div>
            <section className="card-section">
              {recommendedItems.map((item, index) => (
                <div className="info-card" key={index}>
                  <img src={item.image} alt={item.name} />
                  <h5>{item.name}</h5>
                </div>
              ))}
            </section>
            <div className="Today-Target">
              <h3>Today Target: 243 Calorie</h3>
              <h3>Your Custom: 367 Calorie</h3>
            </div>
          </div>

          <div className="Calorie-ExtraMeal">
            <div className="Calorie-Meter">
              <img src={CalorieMeter} alt="Calorie Meter" />
            </div>

            <div className="Extra-Meal-Cards">
              <div className="Card-Section">
                <h3 className="Today-Extra-Meal">Today Extra Meal</h3>
                <div className="Card-Date">
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="Meal-Cards-Container">
                  {meals.map((meal, index) => (
                    <div className="Meal-Card" key={index}>
                      <h4>{meal.mealName}</h4>
                      <p><strong>Quantity:</strong> {meal.quantity}</p>
                      <p><strong>Type:</strong> {meal.mealType}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {showPopup && (
          <div className="Popup-Overlay">
            <div className="Popup-Form">
              <h3>Add Your Extra Meal</h3>
              <form onSubmit={handleSubmit}>
                <input 
                   type="date" 
                   value={date}
                   onChange={(e) => setDate(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Meal Name"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Taken Weight or grams, ml & etc"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Meal Type"
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                  required
                />
                <div className="Save-Cancel-Button">
                  <button type="button" className="Cancel-Button" onClick={() => setShowPopup(false)}>Cancel</button>
                  <button type="submit" className="Submit-Button">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <DietCarousel />

        <footer>
          <div className="Dashboard-Footer">
             <h1>&copy; 2025 FitMealPartner.in All rights reserved.</h1>
          </div>
        </footer>
      </section>
    </div>
  );
};

export default DashboardPage;
