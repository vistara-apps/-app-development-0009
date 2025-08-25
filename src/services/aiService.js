import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateUIPreview(context) {
  try {
    // For demo purposes, we'll use a mock response if no API key is available
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      return generateMockPreview(context)
    }

    const prompt = `
      Generate a basic HTML preview for the following idea/feature: "${context}"
      
      Create a simple, interactive HTML structure that demonstrates the core concept.
      Include:
      - Basic HTML elements (divs, buttons, inputs, etc.)
      - Inline CSS for styling
      - Simple JavaScript for interactivity
      - Use modern, clean design principles
      - Make it responsive and user-friendly
      
      Return only the HTML content that would go inside a container div. No external dependencies.
      Use inline styles and inline JavaScript only.
    `

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a skilled UI/UX developer who creates clean, modern, and interactive HTML previews.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || generateMockPreview(context)
  } catch (error) {
    console.error('AI Preview Generation Error:', error)
    return generateMockPreview(context)
  }
}

function generateMockPreview(context) {
  // Generate a mock preview based on the context
  const isRecipeApp = context.toLowerCase().includes('recipe') || context.toLowerCase().includes('meal')
  const isHabitTracker = context.toLowerCase().includes('habit') || context.toLowerCase().includes('track')
  
  if (isRecipeApp) {
    return `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 400px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 12px 12px 0 0;">
          <h2 style="margin: 0 0 10px 0; font-size: 24px;">Recipe Planner</h2>
          <p style="margin: 0; opacity: 0.9;">Plan your weekly meals effortlessly</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Dietary Preferences</label>
            <select style="width: 100%; padding: 10px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 14px;">
              <option>Vegetarian</option>
              <option>Vegan</option>
              <option>Keto</option>
              <option>Mediterranean</option>
            </select>
          </div>
          
          <div style="margin-bottom: 20px;">
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #333;">Budget Range</label>
            <input type="range" min="50" max="200" value="100" style="width: 100%;" />
            <span style="font-size: 14px; color: #666;">$100/week</span>
          </div>
          
          <button onclick="this.innerHTML='✓ Generating meal plan...'; this.style.background='#28a745';" style="width: 100%; padding: 12px; background: #667eea; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
            Generate Meal Plan
          </button>
          
          <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #333;">This Week's Plan</h4>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="color: #666;">Monday: Veggie Stir-fry</span>
              <span style="font-size: 12px; color: #667eea;">$12</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="color: #666;">Tuesday: Lentil Curry</span>
              <span style="font-size: 12px; color: #667eea;">$8</span>
            </div>
          </div>
        </div>
      </div>
    `
  }
  
  if (isHabitTracker) {
    return `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 400px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 20px; border-radius: 12px 12px 0 0;">
          <h2 style="margin: 0 0 10px 0; font-size: 24px;">Habit Tracker</h2>
          <p style="margin: 0; opacity: 0.9;">Build better routines with AI insights</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          <div style="margin-bottom: 20px;">
            <h4 style="margin: 0 0 15px 0; color: #333;">Today's Habits</h4>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px; margin-bottom: 10px;">
              <span style="color: #333;">💧 Drink 8 glasses of water</span>
              <div style="display: flex; gap: 5px;">
                <div onclick="this.style.background='#28a745'" style="width: 20px; height: 20px; border: 2px solid #28a745; border-radius: 50%; cursor: pointer;"></div>
                <div onclick="this.style.background='#28a745'" style="width: 20px; height: 20px; border: 2px solid #ddd; border-radius: 50%; cursor: pointer;"></div>
                <div style="width: 20px; height: 20px; border: 2px solid #ddd; border-radius: 50%;"></div>
              </div>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px; margin-bottom: 10px;">
              <span style="color: #333;">🏃‍♂️ 30 min exercise</span>
              <button onclick="this.innerHTML='✓'; this.style.background='#28a745'; this.style.color='white';" style="padding: 6px 12px; background: #f093fb; color: white; border: none; border-radius: 6px; cursor: pointer;">
                Complete
              </button>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f8f9fa; border-radius: 8px;">
              <span style="color: #333;">📚 Read for 20 min</span>
              <span style="font-size: 12px; color: #666;">🔥 7 day streak</span>
            </div>
          </div>
          
          <div style="padding: 15px; background: linear-gradient(135deg, #667eea20, #764ba220); border-radius: 8px;">
            <h4 style="margin: 0 0 10px 0; color: #333;">AI Insight</h4>
            <p style="margin: 0; font-size: 14px; color: #666;">"You're most consistent with habits when you do them right after your morning coffee. Try scheduling new habits around this time!"</p>
          </div>
        </div>
      </div>
    `
  }
  
  // Generic preview
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 400px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 12px 12px 0 0;">
        <h2 style="margin: 0 0 10px 0; font-size: 24px;">App Preview</h2>
        <p style="margin: 0; opacity: 0.9;">Interactive demo of your idea</p>
      </div>
      
      <div style="background: white; padding: 20px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
        <div style="margin-bottom: 20px;">
          <input type="text" placeholder="Enter your input..." style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 14px; margin-bottom: 10px;" />
          <button onclick="this.innerHTML='✓ Action completed!'; this.style.background='#28a745';" style="width: 100%; padding: 12px; background: #667eea; color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
            Primary Action
          </button>
        </div>
        
        <div style="padding: 15px; background: #f8f9fa; border-radius: 8px;">
          <h4 style="margin: 0 0 10px 0; color: #333;">Feature Demo</h4>
          <p style="margin: 0; font-size: 14px; color: #666;">This preview demonstrates the core functionality of your idea. Click the button above to see it in action!</p>
        </div>
      </div>
    </div>
  `
}