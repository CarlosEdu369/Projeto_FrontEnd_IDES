// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Homepage Tests
 * Tests for the main landing page of Roteiro Turístico - Madeira
 */

test.describe('Homepage', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to homepage before each test
    await page.goto('/');
  });

  test('should display the page title', async ({ page }) => {
    // Verify the page title contains Roteiros
    await expect(page).toHaveTitle(/Roteiros - Madeira Island Experiences/);
  });

  test('should display the logo in the navbar', async ({ page }) => {
    // Check that the logo is visible
    const logo = page.locator('.logo');
    await expect(logo).toBeVisible();
    await expect(logo).toHaveText(/Roteiros/);
  });

  test('should display the hero section', async ({ page }) => {
    // Verify hero section content
    const heroTitle = page.locator('.hero h1');
    await expect(heroTitle).toHaveText('A Madeira aguarda pela tua história');
    
    const heroSubtitle = page.locator('.hero p');
    await expect(heroSubtitle).toContainText('Entra num mundo onde o Atlântico encontra a eterna Primavera');
  });

  test('should display product cards', async ({ page }) => {
    // Wait for experiences to load
    const experienceGrid = page.locator('.grid');
    await expect(experienceGrid).toBeVisible();
    
    // Check that at least one experience card exists
    const experienceCards = page.locator('.experience-card');
    await expect(experienceCards).toHaveCount(6); // We have 6 items
  });

  test('should display product information correctly', async ({ page }) => {
    // Check first item card has required elements
    const firstExperience = page.locator('.experience-card').first();
    
    await expect(firstExperience.locator('h3')).toBeVisible();
    await expect(firstExperience.locator('.price-value')).toBeVisible();
    await expect(firstExperience.locator('.vagas-info')).toBeVisible();
    await expect(firstExperience.locator('button')).toBeVisible();
  });

  test('should have a working search bar', async ({ page }) => {
    const searchInput = page.locator('.search-bar input');
    const searchBtn = page.locator('.search-bar button');
    
    await expect(searchInput).toBeVisible();
    await expect(searchBtn).toBeVisible();
    
    // Type in search bar
    await searchInput.fill('trilho');
    await searchBtn.click();
    
    // Wait for filtered results
    await page.waitForTimeout(500);
    
    // Should show only trilho product
    const experienceCards = page.locator('.experience-card');
    await expect(experienceCards).toHaveCount(1);
  });

  test('should filter products by category', async ({ page }) => {
    const categoryFilter = page.locator('.filter-group select').first();
    
    // Select Natureza category
    await categoryFilter.selectOption('Natureza');
    
    // Wait for filter to apply
    await page.waitForTimeout(500);
    
    // Check that all visible products are Natureza
    const experienceCards = page.locator('.experience-card');
    await expect(experienceCards).toHaveCount(3);
  });

  test('should display cart count in navbar', async ({ page }) => {
    const cartBadge = page.locator('.cart-badge .badge');
    // Initially no badge if 0
    await expect(cartBadge).not.toBeVisible();
  });

  test('should have login link', async ({ page }) => {
    const authLink = page.locator('.nav-link');
    
    await expect(authLink).toBeVisible();
    await expect(authLink).toContainText('Entrar');
  });

});
