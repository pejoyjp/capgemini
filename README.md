# React Star Wars API Challenge

This is the answer to a Capgemini written test question. It is a React project whose main function is to display Star Wars API data and implement basic data browsing, searching, and detailed information viewing functions.

##  Features

### Core Functionality
- **Data Display**: Showcase all data types from the Star Wars API
  - People
  - Planets
  - Films
  - Species 
  - Vehicles
  - Starships

- **Search Functionality**: Real-time search support for all data types
- **Pagination**: Complete pagination navigation support
- **Detail Pages**: Detailed information display for each entry
- **Responsive Design**: Adapts to different screen sizes
- **Data Caching**: Built-in caching mechanism for performance enhancement

### Technical Features
- **Modern React**: Built with React 19 + Hooks
- **Routing Management**: React Router v7 for SPA navigation
- **Proxy Service**: Solves CORS and SSL certificate issues
- **Unit Testing**: Jest test coverage for API service layer
- **BDD Testing**: Cucumber for behavior-driven development
- **Code Standards**: ESLint for code quality assurance

##  Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **HTTP Client**: Fetch API + Axios (proxy service)
- **Testing Framework**: Jest + Cucumber (BDD)
- **Code Linting**: ESLint
- **Package Manager**: pnpm

##  Requirements

- Node.js >= 16.0.0
- pnpm (recommended) or npm
- Modern browser support

##  Quick Start

### Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### Start Development Server
```bash
# Start both frontend dev server and proxy server
pnpm start
# or
npm start
```

The application will start at:
- Frontend Application: http://localhost:5173
- Proxy Server: http://localhost:3001

### Run Tests
```bash
# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate test coverage report
pnpm test:coverage

# Run BDD tests
pnpm test:bdd

# Run BDD tests in watch mode
pnpm test:bdd:watch

# Run all tests (unit + BDD)
pnpm test:all
```

### Build for Production
```bash
pnpm build
```

### Preview Production Build
```bash
pnpm preview
```

##  Project Structure

```
src/
├── components/          # Reusable components
│   ├── Card.jsx        # Data card component
│   ├── Loading.jsx     # Loading state component
│   ├── Menu.jsx        # Navigation menu component
│   ├── Pagination.jsx  # Pagination component
│   └── SearchBar.jsx   # Search bar component
├── pages/              # Page components
│   ├── Home.jsx        # Home page
│   ├── films/          # Film-related pages
│   ├── people/         # People-related pages
│   ├── planets/        # Planet-related pages
│   ├── species/        # Species-related pages
│   ├── starships/      # Starship-related pages
│   └── vehicles/       # Vehicle-related pages
├── services/           # API service layer
│   ├── api.js          # Main API service class
│   └── __tests__/      # API test files
└── styles/             # Style configuration
    └── shadcn.js       # Theme configuration
```

##  Core Components

### SwapiService (API Service)
- **Caching Mechanism**: Uses cache for repeated requests within 5 minutes
- **Error Handling**: Comprehensive error catching and handling
- **Unified Interface**: Provides consistent API for all data types
- **Detail Fetching**: Automatically fetches detailed information for list items

### Proxy Server (proxy.js)
- **CORS Resolution**: Handles cross-origin request issues
- **SSL Handling**: Resolves SWAPI SSL certificate problems
- **Request Forwarding**: Transparent proxy for all API requests
- **Error Handling**: Unified error response format

##  Testing

The project includes comprehensive testing coverage with both unit tests and BDD tests:

### Unit Tests (Jest)
- **Request Testing**: Validates HTTP request correctness
- **Cache Testing**: Validates caching mechanism effectiveness
- **Error Handling Testing**: Validates handling of various error scenarios
- **Data Parsing Testing**: Validates correct parsing of API response data
- **Coverage**: 78.94% statement coverage for API service layer

### BDD Tests (Cucumber)
- **Feature-driven scenarios**: Tests user stories and acceptance criteria
- **Gherkin syntax**: Human-readable test specifications
- **End-to-end behavior**: Validates complete user workflows
- **Scenarios covered**:
  - Data display and navigation
  - Search functionality
  - Detail view interactions
  - Error handling
  - Caching behavior
  - Cross-page navigation

##  API Usage Examples

```javascript
import SwapiService from './services/api.js';

// Get people list (with pagination and search)
const people = await SwapiService.getPeople(1, 'luke');

// Get person details
const person = await SwapiService.getPersonDetail(1);

// Get films list
const films = await SwapiService.getFilms('hope');

// Clear cache
SwapiService.clearCache();
```

##  BDD Test Examples

Example BDD scenario using Gherkin syntax:

```gherkin
Feature: Star Wars API Data Display
  As a user
  I want to browse Star Wars data
  So that I can explore the Star Wars universe

  Scenario: Search for a specific character
    Given I am on the people page
    When I search for "Luke"
    Then I should see search results containing "Luke"
    And the results should be filtered

  Scenario: Navigate between different data types
    Given I am on the home page
    When I click on "Films" in the navigation
    Then I should see a list of Star Wars films
    When I click on "Planets" in the navigation
    Then I should see a list of Star Wars planets
```


### SWAPI SSL Certificate Issue
**Problem**: The SSL certificate for https://swapi.dev cannot be properly validated in certain environments
**Solution**: Implemented a local proxy server (proxy.js) to forward API requests

### Development Time Constraints
**Note**: Due to development time constraints (1 day), the project focuses on core functionality implementation:
- ✅ Complete data display functionality
- ✅ Search and pagination features
- ✅ Detail page display
- ✅ Responsive design
- ✅ Unit test coverage

  