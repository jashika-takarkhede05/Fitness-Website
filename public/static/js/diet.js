const diets = {
  gain: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Milk + Banana + Peanut Butter"},
    {meal:"Snack", time:"11:00 AM", desc:"Protein Shake + Almonds"},
    {meal:"Lunch", time:"1:30 PM", desc:"Rice + Paneer Curry + Mixed Veggies"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana + Milk + Dates"},
    {meal:"Dinner", time:"8:00 PM", desc:"Roti + Dal + Paneer + Veggies"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Glass of Milk + 2 Boiled Eggs"}
  ],
  loss: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Green Tea + Fruits"},
    {meal:"Snack", time:"11:00 AM", desc:"Apple + Walnuts"},
    {meal:"Lunch", time:"1:30 PM", desc:"Brown Rice + Grilled Veggies + Dal"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana"},
    {meal:"Dinner", time:"8:00 PM", desc:"Salad + Soup + Grilled Paneer"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Warm Water + Light Snack"}
  ],
  maintain: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Milk + Banana"},
    {meal:"Snack", time:"11:00 AM", desc:"Fruits + Nuts"},
    {meal:"Lunch", time:"1:30 PM", desc:"Rice + Dal + Veggies + Paneer"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana + Milk"},
    {meal:"Dinner", time:"8:00 PM", desc:"Roti + Veggies + Paneer"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Glass of Milk"}
  ]
};

// Function to show diet plan directly (no intermediate step)
function showDiet(type){
  showDietPlan(type);
}

// Function to display meal plan for selected diet goal
function showDietPlan(dietType){
  const dietDiv = document.getElementById("dietSection");
  const meals = diets[dietType];
  const dietNames = {
    'gain': 'Weight Gain',
    'loss': 'Weight Loss', 
    'maintain': 'Weight Maintain'
  };
  
  dietDiv.innerHTML = `
    <div class="meals-container">
      <div class="meals-header">
        <button class="back-btn diet-back-btn" onclick="window.location.href='/dashboard'">
          <i class="fas fa-arrow-left"></i>
          Back to Dashboard
        </button>
        <h2>${dietNames[dietType]} Meal Plan</h2>
        <p>Follow this nutrition plan for optimal results</p>
      </div>
      
      <div class="meals-timeline">
        ${meals.map((meal, index) => `
          <div class="meal-card diet-meal-card">
            <div class="meal-time">
              <div class="time-icon">
                <i class="fas fa-clock"></i>
              </div>
              <span class="time-text">${meal.time}</span>
            </div>
            <div class="meal-content">
              <h3>${meal.meal}</h3>
              <p>${meal.desc}</p>
            </div>
            <div class="meal-number">
              ${index + 1}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}