// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Checkout Tests
 * Tests for the checkout process including form validation and order submission
 */

test.describe('Checkout', () => {
  
  test.beforeEach(async ({ page }) => {
    // Add an item to cart by navigating to home and clicking add
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('.experience-card button');
    await page.locator('.experience-card button').first().click();
  });

  test('should redirect to cart if cart is empty', async ({ page }) => {
    // Clear cart by going to cart and removing item
    await page.goto('/cart');
    await page.waitForLoadState('networkidle');
    await page.waitForSelector('.cart-item .remove-btn');
    await page.locator('.cart-item .remove-btn').click();
    await page.waitForSelector('.cart-item', { state: 'detached' });
    
    // Try to access checkout
    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');
    
    // Should redirect to cart
    await page.waitForURL('/cart');
  });

  test('should display checkout form', async ({ page }) => {
    await page.goto('/checkout');
    
    // Verify shipping form fields
    await expect(page.locator('#firstName')).toBeVisible();
    await expect(page.locator('#lastName')).toBeVisible();
    await expect(page.locator('#address')).toBeVisible();
    await expect(page.locator('#city')).toBeVisible();
    await expect(page.locator('#zip')).toBeVisible();
    await expect(page.locator('#phone')).toBeVisible();
    
    // Verify payment form fields
    await expect(page.locator('#cardName')).toBeVisible();
    await expect(page.locator('#cardNumber')).toBeVisible();
    await expect(page.locator('#expiry')).toBeVisible();
    await expect(page.locator('#cvv')).toBeVisible();
  });

  test('should display order summary', async ({ page }) => {
    await page.goto('/checkout');
    
    // Verify order summary section
    const orderSummary = page.locator('.order-summary-sidebar');
    await expect(orderSummary).toBeVisible();
    
    // Verify item is listed
    await expect(orderSummary.locator('.order-item')).toHaveCount(1);
    
    // Verify totals are displayed
    await expect(page.locator('#subtotal')).toBeVisible();
    await expect(page.locator('#tax')).toBeVisible();
    await expect(page.locator('#total')).toBeVisible();
  });

  test('should calculate tax correctly', async ({ page }) => {
    await page.goto('/checkout');
    
    // Product 1 is €89.99
    // Tax is 23%
    // Tax should be €20.70
    const tax = page.locator('#tax');
    await expect(tax).toContainText('20.70');
  });

  test('should accept card number input', async ({ page }) => {
    await page.goto('/checkout');
    
    const cardNumber = page.locator('#cardNumber');
    await cardNumber.fill('1234567890123456');
    
    // Should accept the input (no formatting in this component)
    await expect(cardNumber).toHaveValue('1234567890123456');
  });

  test('should accept expiry date input', async ({ page }) => {
    await page.goto('/checkout');
    
    const expiry = page.locator('#expiry');
    await expiry.fill('1225');
    
    // Should accept the input (no formatting in this component)
    await expect(expiry).toHaveValue('1225');
  });

  test('should complete checkout successfully', async ({ page }) => {
    await page.goto('/checkout');
    
    // Fill shipping information
    await page.locator('#firstName').fill('João');
    await page.locator('#lastName').fill('Silva');
    await page.locator('#address').fill('Rua da Autonomia, 123');
    await page.locator('#city').fill('Funchal');
    await page.locator('#zip').fill('9000-000');
    await page.locator('#phone').fill('+351900000000');
    
    // Fill payment information
    await page.locator('#cardName').fill('JOÃO SILVA');
    await page.locator('#cardNumber').fill('4111111111111111');
    await page.locator('#expiry').fill('12/25');
    await page.locator('#cvv').fill('123');
    
    // Submit order
    await page.locator('#placeOrderBtn').click();
    
    // Verify order confirmation modal
    const confirmationModal = page.locator('#orderConfirmation');
    await expect(confirmationModal).toBeVisible();
    await expect(confirmationModal).toContainText('Reserva Confirmada');
    await expect(page.locator('#orderId')).not.toBeEmpty();
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');
    
    // Try to submit empty form
    await page.locator('#placeOrderBtn').click();
    
    // First name should show validation
    const firstName = page.locator('#firstName');
    const isInvalid = await firstName.evaluate((el) => !(/** @type {HTMLInputElement} */ (el)).checkValidity());
    expect(isInvalid).toBe(true);
  });

  test('should validate ZIP code format', async ({ page }) => {
    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');
    
    // Fill all fields but with invalid ZIP
    await page.locator('#firstName').fill('João');
    await page.locator('#lastName').fill('Silva');
    await page.locator('#address').fill('Rua da Autonomia, 123');
    await page.locator('#city').fill('Funchal');
    await page.locator('#zip').fill('abc'); // Invalid ZIP
    await page.locator('#phone').fill('+351900000000');
    
    await page.locator('#placeOrderBtn').click();
    
    // ZIP should show validation error
    const zip = page.locator('#zip');
    const isInvalid = await zip.evaluate((el) => !(/** @type {HTMLInputElement} */ (el)).checkValidity());
    expect(isInvalid).toBe(true);
  });

});
