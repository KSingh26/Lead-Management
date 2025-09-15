# Lead Management Module

A modern, responsive React application for managing business leads with form validation, search functionality, and local storage persistence.

## Features

### 🎯 Core Functionality
- **Lead Capture Form** with comprehensive validation
- **Lead List Display** with responsive table/card views
- **Real-time Search** by name, email, or phone number
- **Local Storage Persistence** - data persists across browser sessions
- **Delete Functionality** with confirmation dialogs

### 🎨 UI/UX Features
- **Responsive Design** - works on desktop, tablet, and mobile
- **Modern Tailwind CSS** styling with custom animations
- **Toast Notifications** for user feedback
- **Loading States** and error handling
- **Accessibility** features with proper ARIA labels
- **Professional Layout** with clean design patterns

### 🔧 Technical Features
- **Form Validation** with real-time feedback
- **Component Architecture** following React best practices
- **Custom Hooks** for reusable logic
- **TypeScript-ready** structure
- **Performance Optimized** with proper React patterns

## Project Structure

```
src/
├── components/
│   ├── LeadForm.jsx          # Lead capture form with validation
│   ├── LeadList.jsx          # Lead display with table/card views
│   └── SearchFilter.jsx      # Search functionality
├── utils/
│   └── validation.js         # Form validation utilities
├── App.jsx                   # Main application component
├── index.js                  # Application entry point
└── index.css                 # Tailwind CSS and custom styles
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Getting Started

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Adding Leads
1. Fill out the lead capture form with:
   - **Name**: Required, 2-50 characters
   - **Email**: Required, valid email format
   - **Phone**: Required, exactly 10 digits
   - **Message**: Optional, max 500 characters

2. Click "Add Lead" to submit
3. Receive confirmation toast notification

### Managing Leads
- **View Leads**: Responsive table (desktop) or card view (mobile)
- **Search Leads**: Use the search bar to filter by name, email, or phone
- **Delete Leads**: Click delete button with confirmation dialog
- **Persistent Storage**: Data automatically saves to localStorage

### Form Validation
- **Real-time validation**: Errors appear as you type
- **Comprehensive checks**: Name format, email format, phone number format
- **User-friendly messages**: Clear, actionable error descriptions
- **Submit prevention**: Form won't submit with validation errors

## Technical Details

### Dependencies
- **React 18**: Modern React with hooks
- **react-toastify**: Toast notifications
- **Tailwind CSS**: Utility-first CSS framework

### Key Features Implementation

#### Form Validation
```javascript
// Real-time validation with comprehensive error checking
const validateLead = (data) => {
  const errors = {};
  // Name, email, phone validation logic
  return errors;
};
```

#### Local Storage Integration
```javascript
// Automatic persistence with useEffect hooks
useEffect(() => {
  localStorage.setItem('leadManagementLeads', JSON.stringify(leads));
}, [leads]);
```

#### Responsive Design
- **Mobile-first approach** with Tailwind CSS
- **Card view** for mobile devices
- **Table view** for desktop screens
- **Flexible search** and filter components

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Requires JavaScript enabled
- LocalStorage support required for data persistence

## Performance Considerations
- **Optimized re-renders** with proper React patterns
- **Efficient search** with real-time filtering
- **Minimal bundle size** with selected dependencies
- **Responsive images** and optimized assets

## Development Notes

### Code Quality
- **Clean component architecture** with single responsibility
- **Reusable utilities** for validation and formatting
- **Consistent naming** conventions
- **Proper error handling** throughout the application

### Accessibility
- **Semantic HTML** structure
- **ARIA labels** for screen readers
- **Keyboard navigation** support
- **Color contrast** compliance
- **Focus management** for form interactions

### Future Enhancements
- Backend API integration
- Advanced filtering options
- Export functionality (CSV, PDF)
- Lead status tracking
- User authentication
- Bulk operations

## Contributing

This is a showcase project demonstrating React best practices for form handling and data management. Feel free to use this code as a reference for your own projects.

## License

This project is open source and available under the [MIT License](LICENSE).
