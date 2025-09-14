# Animated Search Box UI

A modern, animated search interface built with React.js that recreates the design and UX patterns from the Dribbble design by Shuma87.

## Features

- **Smooth Animations**: Elegant search box expansion with CSS transitions
- **Real-time Search**: Instant filtering of results as you type
- **Keyboard Navigation**: Full keyboard support with arrow keys and Enter
- **Recent Searches**: Remembers your recent searches with localStorage
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Clean, modern interface with gradient background
- **Icon Integration**: FontAwesome icons for visual appeal

## Technologies Used

- React.js
- CSS3 with animations
- FontAwesome icons
- LocalStorage for persistence

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd search-ui
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── SearchBox.js      # Main search component
│   └── SearchBox.css     # Styling and animations
├── data/
│   └── searchData.json   # Sample search data
├── App.js               # Main app component
├── App.css             # Global styles
└── index.js            # Entry point
```

## Key Features Explained

### Search Box Animation
- Starts as a small circular button
- Expands smoothly when clicked/focused
- Includes search icon and clear button
- Responsive width adjustment

### Search Suggestions
- Real-time filtering based on query
- Categorized results (Tutorial, Guide, Course, Design)
- Recent searches section
- Keyboard navigation support
- Hover and selection states

### Responsive Design
- Mobile-first approach
- Adaptive search box width
- Touch-friendly interface
- Optimized for all screen sizes

## Customization

### Adding New Search Data
Edit `src/data/searchData.json` to add new search items:

```json
{
  "id": 11,
  "title": "Your Title",
  "description": "Your description",
  "category": "Category",
  "icon": "icon-name",
  "popularity": 85
}
```

### Styling
Modify `src/components/SearchBox.css` to customize:
- Colors and gradients
- Animation timing
- Layout and spacing
- Typography

## Deployment

### Netlify
1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify

### Other Platforms
The project can be deployed to any static hosting service that supports React applications.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for assessment purposes.

## Credits

- Design inspiration: [Dribbble - Search Results Animation](https://dribbble.com/shots/17399694-Search-Results-Animation) by [Shuma87](https://dribbble.com/Shuma87)
- Icons: FontAwesome
- Built with React.js