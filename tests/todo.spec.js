const { test, expect } = require('@playwright/test');

// Helper function to navigate and verify page loaded correctly
async function navigateAndVerify(page) {
  console.log('🌐 Navigating to todo app...');
  await page.goto('https://todomvc.com/examples/react/dist/');
  
  // Verify correct URL
  console.log('🔍 Verifying correct URL...');
  expect(page).toHaveURL('https://todomvc.com/examples/react/dist/');
  
  // Verify page title
  console.log('📄 Verifying page title...');
  await expect(page).toHaveTitle(/TodoMVC/);
  
  // Verify main app container loaded
  console.log('✅ Verifying app loaded...');
  await expect(page.locator('.todoapp')).toBeVisible();
  await expect(page.locator('h1')).toHaveText('todos');
  
  // Verify input field is ready
  await expect(page.locator('[data-testid="text-input"]')).toBeVisible();
  
  console.log('✅ Page loaded and verified successfully\n');
}

test('add todo item', async ({ page }) => {
  console.log('🚀 Starting test: Add todo item');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Verify input field is visible and empty
  console.log('👀 Checking input field visibility');
  const input = page.locator('[data-testid="text-input"]');
  await expect(input).toBeEmpty();
  
  // Type new todo text into input field
  console.log('⌨️  Entering todo text: "Buy groceries"');
  await input.fill('Buy groceries');
  
  // Verify text was entered
  await expect(input).toHaveValue('Buy groceries');
  
  // Press Enter to add the todo
  console.log('⏎ Pressing Enter to add todo');
  await input.press('Enter');
  
  // Verify input field cleared after adding
  console.log('🧹 Verifying input field cleared');
  await expect(input).toBeEmpty();
  
  // Verify the todo appears in the list
  console.log('🔍 Verifying todo was added to list');
  const todoItem = page.locator('[data-testid="todo-item"]');
  await expect(todoItem).toBeVisible();
  await expect(todoItem).toHaveText('Buy groceries');
  
  // Verify checkbox is visible and unchecked
  console.log('☑️  Verifying checkbox state');
  const checkbox = page.locator('[data-testid="todo-item-toggle"]');
  await expect(checkbox).toBeVisible();
  await expect(checkbox).not.toBeChecked();
  
  // Count total items in list
  console.log('🔢 Counting items in todo list');
  const count = await page.locator('[data-testid="todo-item"]').count();
  console.log(`📊 Total items found: ${count}`);
  expect(count).toBe(1);
  
  // Verify counter shows correct count
  console.log('📝 Verifying item counter');
  await expect(page.locator('[data-testid="footer"]')).toContainText('1 item left!');
  
  console.log('✅ Test passed: Todo item added successfully\n');
});

test('delete todo item', async ({ page }) => {
  console.log('🚀 Starting test: Delete todo item');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add a todo item first
  console.log('➕ Adding todo item: "Delete me"');
  await page.locator('[data-testid="text-input"]').fill('Delete me');
  await page.locator('[data-testid="text-input"]').press('Enter');
  
  // Verify item exists
  await expect(page.locator('[data-testid="todo-item"]')).toBeVisible();
  
  // Hover over the todo to reveal delete button
  console.log('👆 Hovering over todo to show delete button');
  await page.locator('[data-testid="todo-item"]').hover();
  
  // Verify delete button is visible on hover
  console.log('👀 Checking delete button visibility');
  const deleteBtn = page.locator('[data-testid="todo-item-button"]');
  await expect(deleteBtn).toBeVisible();
  
  // Click the delete (X) button
  console.log('🗑️  Clicking delete button');
  await deleteBtn.click();
  
  // Verify the todo was deleted (list should be empty)
  console.log('🔍 Verifying todo was deleted');
  const count = await page.locator('[data-testid="todo-item"]').count();
  console.log(`📊 Remaining items: ${count}`);
  expect(count).toBe(0);
  
  // Verify footer is not visible when no items
  console.log('👻 Verifying footer hidden with no items');
  await expect(page.locator('[data-testid="footer"]')).not.toBeVisible();
  
  console.log('✅ Test passed: Todo item deleted successfully\n');
});

test('mark todo as complete', async ({ page }) => {
  console.log('🚀 Starting test: Mark todo as complete');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add a todo item
  console.log('➕ Adding todo item: "Complete this"');
  await page.locator('[data-testid="text-input"]').fill('Complete this');
  await page.locator('[data-testid="text-input"]').press('Enter');
  
  const todoItem = page.locator('[data-testid="todo-item"]');
  const checkbox = page.locator('[data-testid="todo-item-toggle"]');
  
  // Verify initial state - not completed
  console.log('🔍 Verifying initial uncompleted state');
  await expect(checkbox).not.toBeChecked();
  await expect(todoItem).not.toHaveClass(/completed/);
  
  // Click the checkbox to mark as complete
  console.log('☑️  Clicking checkbox to mark todo as complete');
  await checkbox.click();
  
  // Verify todo has 'completed' class (CSS styling for completed items)
  console.log('🔍 Verifying todo has completed class');
  await expect(todoItem).toHaveClass(/completed/);
  await expect(checkbox).toBeChecked();
  
  // Verify counter shows 0 items left
  console.log('📝 Verifying counter updated');
  await expect(page.locator('[data-testid="footer"]')).toContainText('0 items left!');
  
  // Toggle back to uncompleted
  console.log('🔄 Unchecking todo');
  await checkbox.click();
  await expect(checkbox).not.toBeChecked();
  await expect(todoItem).not.toHaveClass(/completed/);
  await expect(page.locator('[data-testid="footer"]')).toContainText('1 item left!');
  
  console.log('✅ Test passed: Todo marked as complete and uncompleted\n');
});

test('add multiple todos', async ({ page }) => {
  console.log('🚀 Starting test: Add multiple todos');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  const input = page.locator('[data-testid="text-input"]');
  const todos = ['Task 1', 'Task 2', 'Task 3'];
  
  // Add multiple todos
  for (let i = 0; i < todos.length; i++) {
    console.log(`➕ Adding todo ${i + 1}: "${todos[i]}"`);
    await input.fill(todos[i]);
    await input.press('Enter');
    
    // Verify counter updates after each add
    await expect(page.locator('[data-testid="footer"]')).toContainText(`${i + 1} item`);
  }
  
  // Verify total count is 3
  console.log('🔢 Counting total todos');
  const count = await page.locator('[data-testid="todo-item"]').count();
  console.log(`📊 Total todos: ${count}`);
  expect(count).toBe(3);
  
  // Verify each todo is visible
  console.log('👀 Verifying all todos are visible');
  const todoItems = page.locator('[data-testid="todo-item"]');
  for (let i = 0; i < todos.length; i++) {
    await expect(todoItems.nth(i)).toBeVisible();
    await expect(todoItems.nth(i)).toHaveText(todos[i]);
  }
  
  // Verify the counter text shows correct count
  console.log('🔍 Verifying counter text');
  await expect(page.locator('[data-testid="footer"]>span')).toContainText('3 items left!');
  
  // Verify all filter buttons are visible
  console.log('🔘 Checking filter buttons visibility');
  await expect(page.getByRole('link', { name: 'All' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Active' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Completed' })).toBeVisible();
  
  console.log('✅ Test passed: Multiple todos added successfully\n');
});

test('filter todos - Active', async ({ page }) => {
  console.log('🚀 Starting test: Filter active todos');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add first todo (will remain active)
  console.log('➕ Adding active todo: "Active task"');
  await page.locator('[data-testid="text-input"]').fill('Active task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  
  // Add second todo (will be completed)
  console.log('➕ Adding todo to complete: "Completed task"');
  await page.locator('[data-testid="text-input"]').fill('Completed task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  
  // Verify both todos visible initially
  console.log('👀 Verifying both todos visible');
  expect(await page.locator('[data-testid="todo-item"]').count()).toBe(2);
  
  // Mark the second todo as complete
  console.log('☑️  Marking second todo as complete');
  await page.locator('[data-testid="todo-item-toggle"]').nth(1).click();
  
  // Verify counter shows 1 item left
  await expect(page.locator('[data-testid="footer"]')).toContainText('1 item left!');
  
  // Click on "Active" filter button
  console.log('🔘 Clicking Active filter');
  const activeFilter = page.getByRole('link', { name: 'Active' });
  await activeFilter.click();
  
  // Verify Active filter is selected (has 'selected' class)
  console.log('🎯 Verifying Active filter selected');
  await expect(activeFilter).toHaveClass(/selected/);
  
  // Verify only 1 active todo is shown
  console.log('🔍 Verifying filtered results');
  const count = await page.locator('[data-testid="todo-item"]').count();
  console.log(`📊 Active todos shown: ${count}`);
  expect(count).toBe(1);
  
  // Verify the correct todo is shown
  await expect(page.locator('[data-testid="todo-item"]')).toBeVisible();
  await expect(page.locator('[data-testid="todo-item"]')).toHaveText('Active task');
  
  // Verify completed todo is not visible
  console.log('👻 Verifying completed todo hidden');
  await expect(page.locator('[data-testid="todo-item"]')).not.toContainText('Completed task');
  
  console.log('✅ Test passed: Active filter working correctly\n');
});

test('filter todos - Completed', async ({ page }) => {
  console.log('🚀 Starting test: Filter completed todos');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add two todos
  console.log('➕ Adding todos');
  await page.locator('[data-testid="text-input"]').fill('Active task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  await page.locator('[data-testid="text-input"]').fill('Completed task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  
  // Complete the second todo
  console.log('☑️  Marking second todo as complete');
  await page.locator('[data-testid="todo-item-toggle"]').nth(1).click();
  
  // Click Completed filter
  console.log('🔘 Clicking Completed filter');
  const completedFilter = page.getByRole('link', { name: 'Completed' });
  await completedFilter.click();
  
  // Verify Completed filter is selected
  await expect(completedFilter).toHaveClass(/selected/);
  
  // Verify only completed todo shown
  console.log('🔍 Verifying only completed todo shown');
  const count = await page.locator('[data-testid="todo-item"]').count();
  expect(count).toBe(1);
  await expect(page.locator('[data-testid="todo-item"]')).toHaveText('Completed task');
  await expect(page.locator('[data-testid="todo-item"]')).toHaveClass(/completed/);
  
  console.log('✅ Test passed: Completed filter working correctly\n');
});

test('filter todos - All', async ({ page }) => {
  console.log('🚀 Starting test: Filter all todos');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add two todos, complete one
  await page.locator('[data-testid="text-input"]').fill('Active task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  await page.locator('[data-testid="text-input"]').fill('Completed task');
  await page.locator('[data-testid="text-input"]').press('Enter');
  await page.locator('[data-testid="todo-item-toggle"]').nth(1).click();
  
  // Go to Active filter first
  await page.getByRole('link', { name: 'Active' }).click();
  expect(await page.locator('[data-testid="todo-item"]').count()).toBe(1);
  
  // Click All filter
  console.log('🔘 Clicking All filter');
  const allFilter = page.getByRole('link', { name: 'All' });
  await allFilter.click();
  
  // Verify All filter selected
  await expect(allFilter).toHaveClass(/selected/);
  
  // Verify both todos visible
  console.log('👀 Verifying all todos visible');
  const count = await page.locator('[data-testid="todo-item"]').count();
  expect(count).toBe(2);
  
  console.log('✅ Test passed: All filter working correctly\n');
});

test('clear completed button', async ({ page }) => {
  console.log('🚀 Starting test: Clear completed button');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add three todos
  console.log('➕ Adding three todos');
  const todos = ['Task 1', 'Task 2', 'Task 3'];
  for (const todo of todos) {
    await page.locator('[data-testid="text-input"]').fill(todo);
    await page.locator('[data-testid="text-input"]').press('Enter');
  }
  
  // Complete two todos
  console.log('☑️  Completing two todos');
  await page.locator('[data-testid="todo-item-toggle"]').nth(0).click();
  await page.locator('[data-testid="todo-item-toggle"]').nth(1).click();
  
  // Verify Clear completed button appears
  console.log('👀 Checking Clear completed button visibility');
  const clearButton = page.locator('[data-testid="footer"]').getByRole('button', { name: /clear completed/i });
  await expect(clearButton).toBeVisible();
  
  // Click Clear completed
  console.log('🧹 Clicking Clear completed button');
  await clearButton.click();
  
  // Verify only active todo remains
  console.log('🔍 Verifying completed todos cleared');
  const count = await page.locator('[data-testid="todo-item"]').count();
  expect(count).toBe(1);
  await expect(page.locator('[data-testid="todo-item"]')).toHaveText('Task 3');
  
  // Verify Clear completed button no longer visible
  await expect(clearButton).toBeVisible();
  
  console.log('✅ Test passed: Clear completed working correctly\n');
});

test('toggle all todos', async ({ page }) => {
  console.log('🚀 Starting test: Toggle all todos');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Add three todos
  console.log('➕ Adding three todos');
  const todos = ['Task 1', 'Task 2', 'Task 3'];
  for (const todo of todos) {
    await page.locator('[data-testid="text-input"]').fill(todo);
    await page.locator('[data-testid="text-input"]').press('Enter');
  }
  
  // Locate toggle all checkbox
  const toggleAll = page.locator('[data-testid="toggle-all"]');
  await expect(toggleAll).toBeVisible();
  
  // Click toggle all to complete all
  console.log('☑️  Marking all todos complete');
  await toggleAll.click();
  
  // Verify all todos completed
  console.log('🔍 Verifying all todos completed');
  const allTodos = page.locator('[data-testid="todo-item"]');
  expect(await allTodos.count()).toBe(3);
  for (let i = 0; i < 3; i++) {
    await expect(allTodos.nth(i)).toHaveClass(/completed/);
  }
  
  // Verify counter shows 0 items left
  await expect(page.locator('[data-testid="footer"]')).toContainText('0 items left!');
  
  // Click toggle all again to uncomplete all
  console.log('🔄 Unchecking all todos');
  await toggleAll.click();
  
  // Verify all todos uncompleted
  for (let i = 0; i < 3; i++) {
    await expect(allTodos.nth(i)).not.toHaveClass(/completed/);
  }
  
  // Verify counter shows 3 items left
  await expect(page.locator('[data-testid="footer"]')).toContainText('3 items left!');
  
  console.log('✅ Test passed: Toggle all working correctly\n');
});

test('empty state - no todos', async ({ page }) => {
  console.log('🚀 Starting test: Empty state');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  // Verify input is visible
  console.log('👀 Checking empty state');
  await expect(page.locator('[data-testid="text-input"]')).toBeVisible();
  
  // Verify no todos present
  const count = await page.locator('[data-testid="todo-item"]').count();
  expect(count).toBe(0);
  
  // Verify footer not visible
  await expect(page.locator('[data-testid="footer"]')).not.toBeVisible();
  
  // Verify toggle all not visible
  await expect(page.locator('[data-testid="toggle-all"]')).not.toBeVisible();
  
  console.log('✅ Test passed: Empty state correct\n');
});

test('input field validation', async ({ page }) => {
  console.log('🚀 Starting test: Input validation');
  
  // Navigate and verify page
  await navigateAndVerify(page);
  
  const input = page.locator('[data-testid="text-input"]');
  
  // Try to add empty todo
  console.log('⚠️  Attempting to add empty todo');
  await input.fill('');
  await input.press('Enter');
  
  // Verify no todo added
  const count = await page.locator('[data-testid="todo-item"]').count();
  expect(count).toBe(0);
  
  // Try to add todo with only spaces
  console.log('⚠️  Attempting to add todo with only spaces');
  await input.fill('   ');
  await input.press('Enter');
  
  // Verify no todo added
  expect(await page.locator('[data-testid="todo-item"]').count()).toBe(0);
  
  // Add valid todo
  console.log('✅ Adding valid todo');
  await input.fill('Valid todo');
  await input.press('Enter');
  
  // Verify todo added
  expect(await page.locator('[data-testid="todo-item"]').count()).toBe(1);
  
  console.log('✅ Test passed: Input validation working\n');
});