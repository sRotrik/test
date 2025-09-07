# EventHub - Modern Event Management Website

A beautiful, responsive event management website built with React, featuring a dynamic event ribbon slider, category filtering, and interactive modals.

## Features

- 🎯 **Event Ribbon Slider**: Camera-style transitions with auto-play and manual navigation
- 🎨 **Modern UI/UX**: Beautiful gradients, animations, and responsive design
- 🔍 **Search & Filter**: Real-time search and category filtering
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- 🎭 **Interactive Modals**: Detailed event information with popup effects
- ⚡ **Smooth Animations**: Framer Motion powered animations throughout
- 🎪 **Rich Event Data**: Comprehensive event information with images

## Technologies Used

- **React 18** - Modern React with hooks
- **Framer Motion** - Smooth animations and transitions
- **React Icons** - Beautiful icon set
- **CSS3** - Modern styling with gradients and animations
- **JSON** - Local data storage

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Project Structure

```
src/
├── App.js          # Main application component
├── App.css         # Styles and animations
├── index.js        # React app entry point
└── data.json       # Event and category data
```

## Key Components

### Event Ribbon Slider
- Auto-playing slideshow with 5-second intervals
- Smooth camera-style transitions
- Manual navigation with indicators
- Hover effects and click interactions

### Navigation Bar
- Fixed header with blur effect
- Search functionality
- Responsive mobile menu
- Smooth scroll navigation

### Category System
- 8 different event categories
- Color-coded category buttons
- Dynamic filtering
- Icon-based visual representation

### Event Cards
- Hover animations
- Image overlays with pricing
- Detailed event information
- Click-to-view modal

### Modal System
- Full-screen event details
- Speaker information
- Action buttons (Buy Tickets, Add to Calendar)
- Smooth open/close animations

## Customization

### Adding New Events
Edit `src/data.json` to add new events:

```json
{
  "id": 9,
  "title": "Your Event Title",
  "description": "Event description...",
  "date": "2024-12-01",
  "time": "07:00 PM",
  "location": "Event Location",
  "price": "$99",
  "category": "Technology",
  "image": "https://your-image-url.com/image.jpg",
  "featured": true,
  "attendees": 500,
  "speakers": ["Speaker 1", "Speaker 2"]
}
```

### Styling
- Modify `src/App.css` for custom styling
- Update color schemes in CSS variables
- Adjust animations and transitions

### Categories
Add new categories in `src/data.json`:

```json
{
  "id": 9,
  "name": "Sports",
  "icon": "⚽",
  "color": "#10B981",
  "count": 5
}
```

## Features in Detail

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly interactions
- Optimized for all screen sizes

### Performance
- Optimized images from Unsplash
- Efficient React rendering
- Smooth 60fps animations
- Minimal bundle size

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!

---

Built with ❤️ using React and modern web technologies.
