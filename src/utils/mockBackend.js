// Mock Backend Logic

const DELAY = 800; // Simulate network delay

export const mockBackend = {
  // User Authentication
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          // Simulate successful login
          const user = {
            id: 'user_123',
            email,
            name: email.split('@')[0],
            isPaid: false,
            credits: 0,
            lastReset: new Date().toISOString(),
          };
          
          // Check if user exists in local storage (simulating DB)
          const storedUser = localStorage.getItem('ai_influencer_user');
          if (storedUser) {
            const parsed = JSON.parse(storedUser);
            if (parsed.email === email) {
              resolve(parsed);
              return;
            }
          }
          
          // New user
          localStorage.setItem('ai_influencer_user', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, DELAY);
    });
  },

  signup: async (email, password) => {
    return mockBackend.login(email, password); // Same logic for mock
  },

  // Payment
  pay: async (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const storedUser = localStorage.getItem('ai_influencer_user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          user.isPaid = true;
          user.credits = 20; // Initial 20 credits
          user.lastReset = new Date().toISOString();
          localStorage.setItem('ai_influencer_user', JSON.stringify(user));
          resolve(user);
        } else {
          resolve(null);
        }
      }, DELAY);
    });
  },

  // Image Generation
  generateImage: async (userId, prompt) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const storedUser = localStorage.getItem('ai_influencer_user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          
          // Check monthly reset
          const lastReset = new Date(user.lastReset);
          const now = new Date();
          if (now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
            user.credits = 20;
            user.lastReset = now.toISOString();
          }

          if (user.credits > 0) {
            user.credits -= 1;
            localStorage.setItem('ai_influencer_user', JSON.stringify(user));
            
            // Return a mock image URL (using placeholder service)
            const seed = Math.floor(Math.random() * 1000);
            const imageUrl = `https://picsum.photos/seed/${seed}/1024/1024`;
            
            resolve({ 
              success: true, 
              imageUrl, 
              remainingCredits: user.credits 
            });
          } else {
            reject(new Error('Monthly limit reached. Credits will reset next month.'));
          }
        } else {
          reject(new Error('User not found'));
        }
      }, DELAY * 2); // Longer delay for generation
    });
  },
  
  // Get User Status
  getUser: async () => {
    return new Promise((resolve) => {
      const storedUser = localStorage.getItem('ai_influencer_user');
      if (storedUser) {
        resolve(JSON.parse(storedUser));
      } else {
        resolve(null);
      }
    });
  }
};
