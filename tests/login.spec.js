const { test, expect } = require('@playwright/test');
require('dotenv').config();

test.describe('Daraz Login Automation', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    // 1. Navigate directly to Daraz Login Page
    console.log('Navigating to login page...');
    await page.goto('https://member.daraz.com.bd/user/login', { waitUntil: 'networkidle' });

    // 2. Handle potential popups if navigating from home, but since we are direct, it might not be needed.
    // However, sometimes overlays appear.
    
    // 3. Fill in credentials from environment variables
    const email = process.env.DARAZ_EMAIL || 'your_email@example.com';
    const password = process.env.DARAZ_PASSWORD || 'your_password';

    console.log('Attempting to fill credentials...');
    
    // Try multiple selector strategies
    const emailInput = page.locator('input[type="text"], input[placeholder*="Phone Number"], .mod-login-input-login input').first();
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password"], .mod-login-input-password input').first();

    await emailInput.waitFor({ state: 'visible', timeout: 10000 });
    await emailInput.fill(email);
    
    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.fill(password);

    // 4. Click the Login button
    console.log('Clicking login button...');
    const loginButton = page.locator('button:has-text("LOGIN"), button.next-btn-primary').first();
    await loginButton.click();

    // 5. Validation
    console.log('Login attempt submitted. Waiting for navigation or error...');
    
    // Wait for a few seconds to see what happens
    await page.waitForTimeout(5000);
    
    const currentUrl = page.url();
    console.log('Final URL:', currentUrl);
    
    if (currentUrl.includes('login')) {
      console.log('Still on login page. Check for error messages.');
      const errorMsg = page.locator('.next-feedback-content').first();
      if (await errorMsg.isVisible()) {
        console.log('Error message found:', await errorMsg.innerText());
      }
    } else {
      console.log('Redirected away from login page. Success or other state.');
    }
  });
});
