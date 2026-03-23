import { useState } from 'react'
import './App.css'

interface Recipe {
  name: string
  ingredients: string[]
  instructions: string[]
  calories: number
  prepTime: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
}

function App() {
  const [ingredients, setIngredients] = useState('')
  const [dietary, setDietary] = useState('')
  const [optimizedRecipe, setOptimizedRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(false)

  const sampleRecipes: Recipe[] = [
    {
      name: 'Mediterranean Chickpea Bowl',
      ingredients: ['chickpeas', 'tomatoes', 'cucumber', 'olive oil', 'lemon', 'garlic'],
      instructions: [
        'Drain and rinse chickpeas',
        'Dice tomatoes and cucumber',
        'Mix all vegetables in a bowl',
        'Dress with olive oil and lemon juice',
        'Add minced garlic and season to taste'
      ],
      calories: 320,
      prepTime: 15,
      difficulty: 'Easy'
    },
    {
      name: 'Quick Veggie Stir-Fry',
      ingredients: ['bell peppers', 'broccoli', 'carrots', 'soy sauce', 'ginger', 'garlic'],
      instructions: [
        'Heat oil in a wok or large pan',
        'Add minced ginger and garlic, sauté for 30 seconds',
        'Add chopped vegetables',
        'Stir-fry for 5-7 minutes',
        'Add soy sauce and serve over rice'
      ],
      calories: 180,
      prepTime: 20,
      difficulty: 'Easy'
    },
    {
      name: 'Protein Power Smoothie',
      ingredients: ['banana', 'spinach', 'protein powder', 'almond milk', 'peanut butter'],
      instructions: [
        'Add all ingredients to blender',
        'Blend until smooth',
        'Add ice if desired',
        'Serve immediately'
      ],
      calories: 280,
      prepTime: 5,
      difficulty: 'Easy'
    },
    {
      name: 'Avocado Toast Deluxe',
      ingredients: ['avocado', 'whole grain bread', 'eggs', 'tomatoes', 'salt', 'pepper'],
      instructions: [
        'Toast bread until golden',
        'Mash avocado with salt and pepper',
        'Fry or poach eggs',
        'Spread avocado on toast',
        'Top with eggs and sliced tomatoes'
      ],
      calories: 350,
      prepTime: 10,
      difficulty: 'Easy'
    }
  ]

  const optimizeRecipe = () => {
    setLoading(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const userIngredients = ingredients.toLowerCase().split(',').map(i => i.trim())
      const dietaryPrefs = dietary.toLowerCase()
      
      // Find best matching recipe based on ingredients
      let bestMatch = sampleRecipes[0]
      let maxMatches = 0
      
      for (const recipe of sampleRecipes) {
        const matches = recipe.ingredients.filter(ing => 
          userIngredients.some(userIng => ing.includes(userIng) || userIng.includes(ing))
        ).length
        
        // Filter by dietary preferences
        if (dietaryPrefs.includes('vegan') && recipe.name.includes('eggs')) continue
        if (dietaryPrefs.includes('low-calorie') && recipe.calories > 300) continue
        
        if (matches > maxMatches) {
          maxMatches = matches
          bestMatch = recipe
        }
      }
      
      setOptimizedRecipe(bestMatch)
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🍳 Recipe Optimizer</h1>
        <p>Get personalized recipes based on your ingredients and dietary preferences</p>
      </header>

      <main className="main">
        <div className="input-section">
          <div className="input-group">
            <label htmlFor="ingredients">Available Ingredients (comma-separated)</label>
            <input
              id="ingredients"
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="e.g., tomatoes, chickpeas, spinach, garlic"
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="dietary">Dietary Preferences</label>
            <input
              id="dietary"
              type="text"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="e.g., vegan, low-calorie, gluten-free"
              className="input-field"
            />
          </div>

          <button 
            onClick={optimizeRecipe}
            disabled={!ingredients || loading}
            className="optimize-btn"
          >
            {loading ? 'Optimizing...' : '✨ Optimize Recipe'}
          </button>
        </div>

        {optimizedRecipe && (
          <div className="recipe-card">
            <h2>{optimizedRecipe.name}</h2>
            
            <div className="recipe-meta">
              <span className="badge">⏱️ {optimizedRecipe.prepTime} min</span>
              <span className="badge">🔥 {optimizedRecipe.calories} cal</span>
              <span className="badge">📊 {optimizedRecipe.difficulty}</span>
            </div>

            <div className="recipe-section">
              <h3>Ingredients</h3>
              <ul>
                {optimizedRecipe.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="recipe-section">
              <h3>Instructions</h3>
              <ol>
                {optimizedRecipe.instructions.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {!optimizedRecipe && !loading && (
          <div className="placeholder">
            <p>Enter your ingredients to get started!</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Built with React + TypeScript | MVP 2026</p>
      </footer>
    </div>
  )
}

export default App
