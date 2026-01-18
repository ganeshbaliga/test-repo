# Expense Tracker - Modern Personal Finance Manager

A complete, production-ready NextJS expense tracking application that helps users manage their personal finances with beautiful analytics and intuitive design.

## Features

### Core Functionality
- **Add Expenses**: Add expenses with date, amount, category, and description
- **Real-time Validation**: Form validation ensuring data integrity
- **Edit & Delete**: Modify or remove existing expenses
- **Search & Filter**: Search by description and filter by category and date range
- **Data Persistence**: All data stored locally using localStorage

### Analytics & Insights
- **Dashboard Overview**: Summary cards showing total spending, monthly spending, and top category
- **Category Breakdown**: Visual breakdown of spending by category with percentages
- **Monthly Trends**: Bar chart showing spending trends over the last 6 months
- **Category Distribution**: Pie chart visualizing expense distribution across categories

### Export & Sharing
- **CSV Export**: Export your expenses to CSV format for external analysis

### Design
- **Modern UI**: Clean, professional interface with a beautiful color scheme
- **Responsive Design**: Fully responsive, works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Subtle animations and transitions for better UX
- **Intuitive Navigation**: Tab-based navigation between Overview and Expenses

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **State Management**: React Context API
- **Data Storage**: localStorage

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd test-repo
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
test-repo/
├── app/
│   ├── layout.tsx          # Root layout with context provider
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles
├── components/
│   ├── Button.tsx          # Reusable button component
│   ├── Card.tsx            # Card components
│   ├── Dashboard.tsx       # Dashboard with summary cards
│   ├── ExpenseCharts.tsx   # Chart visualizations
│   ├── ExpenseForm.tsx     # Form for adding/editing expenses
│   ├── ExpenseList.tsx     # List with search and filters
│   ├── Header.tsx          # Application header
│   ├── Input.tsx           # Input component
│   ├── Modal.tsx           # Modal dialog
│   └── Select.tsx          # Select dropdown component
├── lib/
│   └── ExpenseContext.tsx  # Context for state management
├── types/
│   └── index.ts            # TypeScript type definitions
├── utils/
│   ├── analytics.ts        # Analytics and calculations
│   ├── currency.ts         # Currency formatting utilities
│   ├── date.ts             # Date utilities
│   ├── export.ts           # CSV export functionality
│   └── storage.ts          # localStorage utilities
└── package.json
```

## How to Use

### Adding an Expense

1. Fill in the expense form at the top of the page:
   - **Date**: Select the date of the expense (defaults to today)
   - **Amount**: Enter the amount spent (in dollars)
   - **Category**: Choose from Food, Transportation, Entertainment, Shopping, Bills, or Other
   - **Description**: Provide a description of the expense

2. Click "Add Expense" to save

### Viewing Expenses

- Switch between **Overview & Analytics** and **All Expenses** tabs
- The Overview tab shows:
  - Summary cards with key metrics
  - Category breakdown with visual progress bars
  - Monthly spending trend chart
  - Category distribution pie chart

- The All Expenses tab shows:
  - Complete list of expenses
  - Search bar to filter by description or category
  - Date range filters
  - Category filter
  - Total amount in the selected range

### Editing an Expense

1. Navigate to the "All Expenses" tab
2. Click the edit icon (pencil) on any expense
3. Modify the details in the modal that appears
4. Click "Update Expense" to save changes

### Deleting an Expense

1. Navigate to the "All Expenses" tab
2. Click the delete icon (trash) on any expense
3. Confirm the deletion in the dialog

### Exporting Data

1. Click the "Export CSV" button in the header
2. Your expenses will be downloaded as a CSV file
3. The file can be opened in Excel, Google Sheets, or any spreadsheet application

### Filtering Expenses

Use the filter controls in the "All Expenses" tab:
- **Search**: Type to search by description or category
- **Category Filter**: Select a specific category or "All"
- **Date Range**: Set start and end dates to filter by date range

## Features in Detail

### Form Validation

The expense form includes comprehensive validation:
- Date is required and cannot be in the future
- Amount must be a positive number between $0.01 and $999,999.99
- Category must be selected from the predefined list
- Description must be at least 3 characters long

### Analytics Calculations

- **Total Spending**: Sum of all expenses
- **Monthly Spending**: Sum of expenses in the current month
- **Top Category**: Category with the highest total spending
- **Category Breakdown**: Spending amount, count, and percentage for each category
- **Monthly Trends**: Aggregated spending per month for the last 6 months

### Data Persistence

All expense data is automatically saved to localStorage:
- Data persists across browser sessions
- No server or database required
- Data is specific to each browser/device

### Responsive Design

The application is fully responsive:
- **Desktop**: Full layout with side-by-side charts
- **Tablet**: Adjusted layout with stacked charts
- **Mobile**: Single-column layout with collapsible filters

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future versions:
- Multiple currency support
- Budget setting and tracking
- Recurring expenses
- Receipt photo uploads
- Multi-user support with authentication
- Cloud sync across devices
- Advanced reporting
- Import from bank statements

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue in the repository.
