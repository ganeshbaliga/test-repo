# Testing Guide

This guide will help you test all features of the Expense Tracker application.

## Setup

1. Install dependencies: `npm install`
2. Start the development server: `npm run dev`
3. Open http://localhost:3000 in your browser

## Test Cases

### 1. Adding an Expense

**Steps:**
1. Fill in the expense form:
   - Date: Select today's date
   - Amount: Enter 50.00
   - Category: Select "Food"
   - Description: Enter "Lunch at restaurant"
2. Click "Add Expense"

**Expected Result:**
- Form should clear
- Expense appears in the dashboard
- Summary cards update with the new amount
- No errors displayed

### 2. Form Validation

**Test Invalid Amount:**
1. Enter amount as "abc"
2. Try to submit
   - Expected: Error message about invalid amount

**Test Empty Description:**
1. Leave description empty
2. Try to submit
   - Expected: Error message about required description

**Test Short Description:**
1. Enter description as "ab"
2. Try to submit
   - Expected: Error message about minimum 3 characters

### 3. Viewing and Filtering Expenses

**Steps:**
1. Add at least 5 expenses with different categories and dates
2. Go to "All Expenses" tab
3. Test search functionality:
   - Type a keyword from an expense description
   - Expected: Only matching expenses shown
4. Test category filter:
   - Select "Food" from category dropdown
   - Expected: Only food expenses shown
5. Test date range:
   - Set start and end dates
   - Expected: Only expenses within range shown

### 4. Editing an Expense

**Steps:**
1. Navigate to "All Expenses" tab
2. Click the edit icon (pencil) on any expense
3. Modify the description
4. Click "Update Expense"

**Expected Result:**
- Modal closes
- Expense updates in the list
- Analytics update to reflect changes

### 5. Deleting an Expense

**Steps:**
1. Navigate to "All Expenses" tab
2. Click the delete icon (trash) on any expense
3. Confirm deletion in the alert

**Expected Result:**
- Expense removed from list
- Summary cards update
- Charts update

### 6. Dashboard Analytics

**Steps:**
1. Add expenses in multiple categories
2. Go to "Overview & Analytics" tab
3. Verify:
   - Total Spending card shows correct sum
   - This Month card shows current month expenses
   - Top Category card shows the category with highest spending
   - Category breakdown shows all categories with correct percentages
   - Progress bars are proportional

### 7. Charts Visualization

**Steps:**
1. Add expenses across multiple months (change dates)
2. View the charts in "Overview & Analytics" tab
3. Verify:
   - Monthly Spending Trend chart shows bars for each month
   - Category Distribution pie chart shows all categories
   - Hovering shows tooltips with formatted amounts

### 8. CSV Export

**Steps:**
1. Add several expenses
2. Click "Export CSV" button in header
3. Check downloaded file

**Expected Result:**
- CSV file downloads
- File contains all expenses
- Columns: Date, Category, Amount, Description
- Can be opened in Excel/Sheets

### 9. Data Persistence

**Steps:**
1. Add some expenses
2. Refresh the page
3. Verify expenses are still there
4. Close browser completely
5. Reopen and navigate to the app

**Expected Result:**
- All expenses persist across refreshes
- Data remains after browser restart

### 10. Responsive Design

**Test Mobile View:**
1. Open browser DevTools
2. Toggle device toolbar (mobile view)
3. Test all features

**Expected Result:**
- Layout adjusts for mobile
- All features work
- Forms are usable
- Charts are visible
- Buttons are accessible

**Test Tablet View:**
1. Set viewport to tablet size (768px)
2. Test all features

**Expected Result:**
- Layout optimized for tablet
- Charts stack appropriately
- Navigation works smoothly

### 11. Empty State

**Steps:**
1. Clear localStorage or use incognito mode
2. Open the app with no expenses

**Expected Result:**
- Welcome message displayed
- Helpful instructions shown
- No errors in console
- Charts show "No data" message

### 12. Edge Cases

**Test Maximum Amount:**
1. Enter amount: 999999.99
2. Submit
   - Expected: Accepts and saves

**Test Amount Over Limit:**
1. Enter amount: 1000000
2. Try to submit
   - Expected: Error about maximum amount

**Test Future Date:**
1. Try to select a date in the future
   - Expected: Date picker prevents selection

**Test Special Characters in Description:**
1. Enter description with quotes, commas: `Joe's "Cafe", downtown`
2. Save and export to CSV
3. Open CSV
   - Expected: Special characters properly escaped

### 13. Performance

**Test with Many Expenses:**
1. Add 50+ expenses
2. Test filtering
3. Test searching
4. Switch between tabs

**Expected Result:**
- App remains responsive
- No noticeable lag
- Charts render smoothly
- Filters apply quickly

## Accessibility Testing

1. Tab through the entire application
   - Expected: All interactive elements are reachable
2. Submit forms using Enter key
   - Expected: Forms submit correctly
3. Close modal with Escape key
   - Expected: Modal closes

## Browser Testing

Test the application in:
- Chrome
- Firefox
- Safari
- Edge

Verify all features work consistently across browsers.

## Known Limitations

- Data is stored locally (not synced across devices)
- No user authentication
- Single currency (USD)
- Maximum expense amount: $999,999.99
- Charts limited to last 6 months

## Reporting Issues

If you find any bugs or issues:
1. Check browser console for errors
2. Note the steps to reproduce
3. Document expected vs actual behavior
4. Create an issue in the repository
