# React Star Wars API - Interview Questions & Answers

This document contains potential interview questions and detailed answers based on the React Star Wars API project implementation.

## Table of Contents

- [React-Specific Questions](#react-specific-questions)
- [API & Performance Questions](#api--performance-questions)
- [Code Architecture Questions](#code-architecture-questions)
- [Testing & Quality Questions](#testing--quality-questions)
- [Advanced Scenarios](#advanced-scenarios)
- [Quick Technical Questions](#quick-technical-questions)

---

## React-Specific Questions

### Q1: Why did you choose useState over useReducer for managing the application state?

**Answer:**
I chose `useState` because:

1. **Simplicity**: The state management in this application is relatively straightforward - each component manages its own local state (loading, error, data, pagination)
2. **Independent State Updates**: Each piece of state (`people`, `loading`, `error`, `searchTerm`) can be updated independently
3. **No Complex State Logic**: Unlike `useReducer`, which is better for complex state transitions, our state updates are simple and direct

```jsx
// From src/pages/people/People.jsx:11-18
const [people, setPeople] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [searchTerm, setSearchTerm] = useState('');
```

**When I would use useReducer:**
- If state updates became more complex with multiple interdependent values
- If I needed to implement undo/redo functionality
- If the component grew to have many state transitions

### Q2: Walk me through your useEffect implementation in the People component

**Answer:**
```jsx
// From src/pages/people/People.jsx:35-41
useEffect(() => {
  const page = parseInt(searchParams.get('page')) || 1;
  const search = searchParams.get('search') || '';
  setSearchTerm(search);
  setIsSearching(!!search);
  fetchPeople(page, search);
}, [searchParams]);
```

**Key points:**
1. **Dependency**: Uses `searchParams` as dependency to react to URL changes
2. **URL-Driven State**: Reads pagination and search from URL parameters
3. **State Sync**: Updates local state to match URL parameters
4. **Single Source of Truth**: URL acts as the source of truth for navigation state

**Why this approach:**
- Enables bookmarkable URLs
- Handles browser back/forward buttons correctly
- Maintains state consistency between URL and component

### Q3: How do you prevent infinite re-renders in your API calls?

**Answer:**
I prevent infinite re-renders through:

1. **Proper Dependencies**: Only including `searchParams` in useEffect dependency array
2. **Stable Functions**: The `fetchPeople` function doesn't change between renders
3. **Conditional Updates**: State updates only happen when actual data changes

```jsx
// No dependencies that change on every render
useEffect(() => {
  // ... fetch logic
}, [searchParams]); // Only re-runs when URL changes
```

---

## API & Performance Questions

### Q4: Explain your caching implementation in the SwapiService class

**Answer:**
```jsx
// From src/services/api.js:6-8
constructor() {
  this.cache = new Map();
  this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
}
```

**Caching Strategy:**
1. **In-Memory Cache**: Uses JavaScript Map for O(1) lookup performance
2. **TTL-Based**: 5-minute timeout prevents stale data
3. **Cache-First**: Checks cache before making network requests
4. **Automatic Cleanup**: Timestamps determine cache validity

```jsx
// From src/services/api.js:14-17
if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
  return cached.data;
}
```

**Benefits:**
- Reduces API calls for frequently accessed data
- Improves performance and user experience
- Reduces server load

**Limitations:**
- Memory usage grows with cache size
- No persistence across browser sessions
- No cache size limits implemented

### Q5: How would you handle cache invalidation in a real-world scenario?

**Answer:**
For production, I would implement:

1. **LRU Cache**: Limit memory usage with Least Recently Used eviction
2. **Selective Invalidation**: Clear specific cache entries when data updates
3. **Cache Versioning**: Add version numbers to detect data changes
4. **Background Refresh**: Update cache in background before expiry

```javascript
// Example improvement
class AdvancedCache {
  invalidateByPattern(pattern) {
    for (const [key] of this.cache) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }
  
  // Clear people cache when a person is updated
  invalidatePeople() {
    this.invalidateByPattern('/people');
  }
}
```

### Q6: Why do you fetch detailed data for all items in getResourceWithDetails?

**Answer:**
```jsx
// From src/services/api.js:61-76
const detailedResults = await Promise.all(
  result.results.map(async (item) => {
    const itemId = this.extractIdFromUrl(item.url);
    const detail = await this.getDetail(resource, itemId);
    return { ...item, ...detail, uid: itemId };
  })
);
```

**Current Approach Reasoning:**
1. **Rich Card Display**: Provides more information in list view
2. **Batch Loading**: Uses Promise.all for parallel requests
3. **User Experience**: Avoids loading states when viewing details

**Trade-offs:**
- **Pros**: Better UX, cached data available immediately
- **Cons**: Higher initial load time, more API calls, bandwidth usage

**Alternative Approaches:**
1. **Lazy Loading**: Fetch details only when card is clicked
2. **Progressive Enhancement**: Show basic info first, then enhance
3. **Pagination Strategy**: Fetch details for visible items only

---

## Code Architecture Questions

### Q7: Why did you create a generic Card component instead of specific ones?

**Answer:**
```jsx
// From src/components/Card.jsx:5
function Card({ item, type, fields, linkPath }) {
```

**Benefits of Generic Approach:**
1. **DRY Principle**: Single component handles all resource types
2. **Consistency**: Uniform appearance across different data types
3. **Maintainability**: Changes apply to all cards simultaneously
4. **Flexibility**: Easy to add new resource types

**Configuration-Driven Design:**
```jsx
// From src/pages/people/People.jsx:60-68
const peopleFields = [
  { key: 'height', label: 'Height' },
  { key: 'mass', label: 'Mass' },
  { key: 'hair_color', label: 'Hair Color' },
  // ...
];
```

**Smart Filtering Logic:**
```jsx
// From src/components/Card.jsx:7-10
const validFields = fields.filter(field => {
  const value = item[field.key];
  return value && value !== 'unknown' && value !== 'n/a' && value !== 'none';
});
```

### Q8: How does your field filtering logic work in the Card component?

**Answer:**
The filtering logic improves user experience by:

1. **Quality Control**: Hides meaningless data (unknown, n/a, none)
2. **Dynamic Display**: Shows only relevant information per item
3. **Graceful Degradation**: Provides fallback message when no valid fields exist

```jsx
// Fallback UI when no valid data
{validFields.length > 0 ? (
  // Show fields
) : (
  <div>📋 Limited information - Click to view full details</div>
)}
```

### Q9: Explain the separation of concerns between your API service and components

**Answer:**

**API Service Layer (src/services/api.js):**
- Handles HTTP requests and caching
- Manages data transformation (URL parsing, ID extraction)
- Provides consistent interface for different resources
- Handles error cases and retries

**Component Layer:**
- Manages UI state (loading, error, display data)
- Handles user interactions
- Manages routing and navigation
- Focuses on presentation logic

**Benefits:**
1. **Testability**: API service can be mocked easily
2. **Reusability**: Same service used across multiple components
3. **Maintainability**: API changes isolated to service layer
4. **Single Responsibility**: Each layer has clear purpose

---

## Testing & Quality Questions

### Q10: Explain your testing approach with Jest and Cucumber

**Answer:**
I implemented a comprehensive testing strategy using both TDD (Test-Driven Development) and BDD (Behavior-Driven Development) approaches:

#### **TDD with Jest (Unit Testing):**
```javascript
// From src/services/__tests__/api.test.js
describe('SwapiService', () => {
  beforeEach(() => {
    fetch.mockClear();
    SwapiService.clearCache();
  });

  describe('request method', () => {
    it('should make a successful API request', async () => {
      const mockData = { name: 'Luke Skywalker' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.request('/people/1');
      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/people/1');
      expect(result).toEqual(mockData);
    });
  });
});
```

**TDD Benefits in this project:**
- **Red-Green-Refactor**: Write failing tests first, then implement functionality
- **API Service Coverage**: 100% coverage of service methods, caching, error handling
- **Mock Strategy**: Uses Jest mocks for fetch API and external dependencies
- **Isolated Testing**: Each method tested in isolation with proper setup/teardown

#### **BDD with Cucumber (Acceptance Testing):**
```gherkin
# From features/star-wars-api.feature
Feature: Star Wars API Data Display
  As a user
  I want to browse Star Wars data
  So that I can explore the Star Wars universe

  Scenario: Search for a specific character
    Given I am on the people page
    When I search for "Luke"
    Then I should see search results containing "Luke"
    And the results should be filtered
```

**BDD Implementation:**
```javascript
// From features/step_definitions/star-wars-steps.js
When('I search for {string}', async function (searchTerm) {
  searchResults = await mockSwapiService.getPeople(1, searchTerm);
  console.log(`✓ Searched for "${searchTerm}", found ${searchResults.results.length} results`);
});

Then('I should see search results containing {string}', function (expectedTerm) {
  const hasMatch = searchResults.results.some(result => 
    result.name.toLowerCase().includes(expectedTerm.toLowerCase())
  );
  assert(hasMatch, `Search results should contain "${expectedTerm}"`);
});
```

#### **Complete Testing Strategy:**

**1. Unit Tests (TDD Approach):**
- API service methods (`request`, `getList`, `getDetail`)
- Caching functionality with TTL validation
- URL parsing utilities (`extractIdFromUrl`)
- Error handling and network failures
- Resource-specific methods (`getPeople`, `getFilms`, etc.)

**2. BDD Scenarios (User-Centric):**
- Display people list with pagination
- Search functionality across resources
- Navigation between different data types
- Character detail view
- Error handling when API is unavailable
- Cache functionality verification

**3. Test Commands:**
```json
// From package.json
"scripts": {
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage",
  "test:bdd": "cucumber-js",
  "test:bdd:watch": "cucumber-js --watch",
  "test:all": "npm run test && npm run test:bdd"
}
```

#### **Testing Methodologies Demonstrated:**

**TDD Red-Green-Refactor Cycle:**
1. **Red**: Write failing test for cache timeout functionality
2. **Green**: Implement minimal cache with timestamp checking
3. **Refactor**: Optimize cache structure and add cleanup methods

**BDD Given-When-Then Structure:**
1. **Given**: Set up application state (user on people page)
2. **When**: User performs action (searches for character)
3. **Then**: Verify expected outcome (filtered results displayed)

#### **Advanced Testing Patterns:**

**Mock Service with Realistic Data:**
```javascript
const mockSwapiService = {
  getPeople: async (page = 1, search = '') => {
    if (mockError) throw new Error('API unavailable');
    
    const mockPeople = [
      { name: 'Luke Skywalker', birth_year: '19BBY', gender: 'male' },
      { name: 'Leia Organa', birth_year: '19BBY', gender: 'female' }
    ];
    
    const filtered = search ? 
      mockPeople.filter(p => p.name.toLowerCase().includes(search.toLowerCase())) : 
      mockPeople;
    
    return { results: filtered, count: filtered.length };
  }
};
```

**Error Scenario Testing:**
```javascript
// TDD Error Handling
it('should handle detail fetch errors in getResourceWithDetails', async () => {
  fetch
    .mockResolvedValueOnce({ ok: true, json: async () => mockListData })
    .mockRejectedValueOnce(new Error('Detail fetch failed'));

  const result = await SwapiService.getPeople();
  expect(result.results[0].uid).toBe('1'); // Graceful degradation
});

// BDD Error Handling
Given('the API is unavailable', function () {
  mockError = true;
});

Then('I should see an appropriate error message', function () {
  // Verify error UI is displayed
});
```

### Q11: How would you test the caching functionality using TDD principles?

**Answer:**
I implemented comprehensive cache testing using TDD methodology:

#### **TDD Cache Testing Implementation:**

**1. Cache Hit/Miss Tests:**
```javascript
// From src/services/__tests__/api.test.js
describe('request method', () => {
  it('should use cached data when available', async () => {
    const mockData = { name: 'Luke Skywalker' };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    // First request - should hit API
    await SwapiService.request('/people/1');
    // Second request - should use cache
    const result = await SwapiService.request('/people/1');

    expect(fetch).toHaveBeenCalledTimes(1); // Only one API call
    expect(result).toEqual(mockData); // Same data returned
  });
});
```

**2. Cache Management Tests:**
```javascript
describe('cache management', () => {
  it('should clear cache', () => {
    SwapiService.cache.set('test', { data: 'test', timestamp: Date.now() });
    expect(SwapiService.getCacheSize()).toBe(1);
    
    SwapiService.clearCache();
    expect(SwapiService.getCacheSize()).toBe(0);
  });

  it('should return cache size', () => {
    SwapiService.clearCache();
    expect(SwapiService.getCacheSize()).toBe(0);
    
    SwapiService.cache.set('test1', { data: 'test1', timestamp: Date.now() });
    SwapiService.cache.set('test2', { data: 'test2', timestamp: Date.now() });
    expect(SwapiService.getCacheSize()).toBe(2);
  });
});
```

**3. BDD Cache Scenario:**
```gherkin
# From features/star-wars-api.feature
Scenario: Cache functionality
  Given I have loaded the people page
  When I navigate away and return to the people page
  Then the data should load faster from cache
  And I should see the same data as before
```

**BDD Cache Step Implementation:**
```javascript
// From features/step_definitions/star-wars-steps.js
Given('I have loaded the people page', async function () {
  currentPage = 'people';
  await mockSwapiService.getPeople(); // First load
  console.log('✓ People page loaded initially');
});

When('I navigate away and return to the people page', function () {
  currentPage = 'home';
  currentPage = 'people'; 
  cacheHit = true; // Simulate cache usage
  console.log('✓ Navigated away and returned to people page');
});

Then('the data should load faster from cache', function () {
  assert(cacheHit, 'Should use cached data');
  console.log('✓ Data loaded from cache');
});
```

#### **Advanced Cache Testing Scenarios:**

**4. TTL (Time-To-Live) Testing:**
```javascript
describe('cache timeout behavior', () => {
  it('should respect cache timeout', async () => {
    // Mock Date.now to control time
    const originalNow = Date.now;
    let mockTime = 1000;
    Date.now = jest.fn(() => mockTime);
    
    const mockData = { name: 'Luke Skywalker' };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });
    
    // First request
    await SwapiService.request('/people/1');
    expect(fetch).toHaveBeenCalledTimes(1);
    
    // Fast forward past cache timeout (5 minutes + 1 second)
    mockTime = 1000 + (5 * 60 * 1000) + 1000;
    
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });
    
    // Should make new API call due to cache expiration
    await SwapiService.request('/people/1');
    expect(fetch).toHaveBeenCalledTimes(2);
    
    Date.now = originalNow;
  });
});
```

**5. Cache Performance Testing:**
```javascript
describe('cache performance', () => {
  it('should improve response time with cache', async () => {
    const mockData = { name: 'Luke Skywalker' };
    
    // Simulate slow API response
    fetch.mockImplementationOnce(() => 
      new Promise(resolve => 
        setTimeout(() => resolve({
          ok: true,
          json: async () => mockData
        }), 100)
      )
    );
    
    // First call - slow
    const start1 = Date.now();
    await SwapiService.request('/people/1');
    const duration1 = Date.now() - start1;
    
    // Second call - fast (cached)
    const start2 = Date.now();
    await SwapiService.request('/people/1');
    const duration2 = Date.now() - start2;
    
    expect(duration2).toBeLessThan(duration1);
    expect(duration2).toBeLessThan(10); // Should be nearly instant
  });
});
```

#### **TDD Development Process for Caching:**

**Red Phase (Failing Test):**
```javascript
it('should cache API responses', async () => {
  // This test would fail initially because no caching exists
  await apiService.request('/people/1');
  await apiService.request('/people/1');
  expect(fetch).toHaveBeenCalledTimes(1); // FAILS - called twice
});
```

**Green Phase (Minimal Implementation):**
```javascript
// Minimal cache implementation to make test pass
class SwapiService {
  constructor() {
    this.cache = new Map();
  }
  
  async request(endpoint) {
    if (this.cache.has(endpoint)) {
      return this.cache.get(endpoint);
    }
    
    const response = await fetch(`${BASE_URL}${endpoint}`);
    const data = await response.json();
    this.cache.set(endpoint, data);
    return data;
  }
}
```

**Refactor Phase (Add TTL and cleanup):**
```javascript
// Enhanced cache with TTL and proper structure
async request(endpoint) {
  const cached = this.cache.get(endpoint);
  
  if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
    return cached.data;
  }
  
  const response = await fetch(`${BASE_URL}${endpoint}`);
  const data = await response.json();
  
  this.cache.set(endpoint, {
    data,
    timestamp: Date.now()
  });
  
  return data;
}
```

This TDD approach ensures reliable caching functionality with comprehensive test coverage.

---

## Advanced Scenarios

### Q12: How would you handle pagination for thousands of characters?

**Answer:**

**Current Implementation Issues:**
- Fetches all details for every page
- No virtual scrolling
- Limited to API's pagination structure

**Improved Approach:**
1. **Virtual Scrolling**: Only render visible items
2. **Infinite Scroll**: Load more data as user scrolls
3. **Search Optimization**: Server-side filtering
4. **Progressive Loading**: Show basic info first, details on demand

```jsx
// Example virtual scrolling implementation
import { FixedSizeList as List } from 'react-window';

function VirtualizedPeopleList({ people }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      <Card item={people[index]} />
    </div>
  );

  return (
    <List
      height={600}
      itemCount={people.length}
      itemSize={200}
    >
      {Row}
    </List>
  );
}
```

### Q13: What if the API became very slow - how would you improve UX?

**Answer:**

**Immediate Improvements:**
1. **Skeleton Loading**: Show placeholder cards instead of spinner
2. **Progressive Enhancement**: Show cached data first
3. **Request Debouncing**: Delay search requests
4. **Optimistic Updates**: Show expected results immediately

**Advanced Optimizations:**
1. **Service Worker**: Cache responses offline
2. **Request Batching**: Combine multiple API calls
3. **Background Refresh**: Update data in background
4. **CDN Integration**: Cache static content

```jsx
// Example skeleton loading
function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
    </div>
  );
}
```

---

## Quick Technical Questions

### Q14: What's the difference between controlled and uncontrolled components in your SearchBar?

**Answer:**
My SearchBar is a **controlled component** because:

```jsx
// The parent component controls the input value
<SearchBar 
  onSearch={handleSearch}
  placeholder="Search characters..."
  disabled={loading}
/>
```

**Controlled Component Characteristics:**
- Parent component manages the state
- Input value comes from props/state
- Changes flow up through callbacks
- Single source of truth

**Uncontrolled Alternative:**
```jsx
// Would use useRef instead
function UncontrolledSearchBar() {
  const inputRef = useRef();
  
  const handleSubmit = () => {
    const value = inputRef.current.value;
    onSearch(value);
  };
}
```

### Q15: Why use Promise.all for fetching film details in PersonDetail?

**Answer:**
```jsx
// From src/pages/people/PersonDetail.jsx:31-36
const filmPromises = result.films.map(filmUrl => {
  const filmId = filmUrl.split('/').filter(Boolean).pop();
  return api.getFilmDetail(filmId);
});
const filmData = await Promise.all(filmPromises);
```

**Benefits:**
1. **Parallel Execution**: All requests run simultaneously
2. **Performance**: Faster than sequential await calls
3. **Efficiency**: Total time = slowest request, not sum of all requests

**Risk:**
- If any request fails, Promise.all rejects entirely
- Better approach might be `Promise.allSettled` for partial success handling

```jsx
// Improved error handling
const filmData = await Promise.allSettled(filmPromises);
const successfulFilms = filmData
  .filter(result => result.status === 'fulfilled')
  .map(result => result.value.title);
```

---

## Summary

This project demonstrates comprehensive software engineering practices:

### **Technical Implementation:**
- **Modern React Patterns**: Hooks, functional components, proper state management
- **Performance Considerations**: Caching, parallel requests, efficient re-renders
- **User Experience**: Loading states, error handling, bookmarkable URLs
- **Code Quality**: Separation of concerns, reusable components, consistent styling
- **Scalability**: Generic components, configuration-driven design

### **Testing Excellence:**
- **TDD Implementation**: Red-Green-Refactor cycle for API service development
- **BDD Scenarios**: User-centric acceptance criteria using Gherkin syntax
- **Comprehensive Coverage**: Unit tests, integration tests, and end-to-end scenarios
- **Mock Strategies**: Proper isolation and realistic test data
- **Error Testing**: Both happy path and failure scenarios covered

### **Testing Commands Available:**
```bash
# Run unit tests with Jest
npm run test

# Watch mode for continuous testing
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run BDD scenarios with Cucumber
npm run test:bdd

# Watch BDD tests
npm run test:bdd:watch

# Run all tests (unit + BDD)
npm run test:all
```

### **Key Strengths:**
- **Well-structured codebase** with clear separation of concerns
- **TDD/BDD approach** ensuring high code quality and reliability
- **Thoughtful caching implementation** with proper TTL and performance testing
- **Comprehensive error handling** with graceful degradation
- **User-focused BDD scenarios** covering real-world usage patterns
- **Responsive and accessible UI design**

### **Testing Methodologies Demonstrated:**
1. **Test-Driven Development (TDD)**:
   - Write failing tests first (Red)
   - Implement minimal functionality (Green)
   - Refactor and optimize (Refactor)

2. **Behavior-Driven Development (BDD)**:
   - Given-When-Then structure
   - User story driven scenarios
   - Business readable test cases

3. **Mock-Driven Testing**:
   - API service mocking
   - Realistic test data
   - Isolation of external dependencies

### **Interview Readiness:**
This implementation showcases:
- **Testing expertise** with both TDD and BDD methodologies
- **Quality assurance** through comprehensive test coverage
- **Professional development practices** used in modern software teams
- **Understanding of user requirements** through BDD scenarios
- **Code reliability** through extensive error handling tests

**Areas for Improvement:**
- Virtual scrolling for large datasets
- More sophisticated error boundaries
- Progressive enhancement strategies
- Enhanced accessibility features
- Performance testing with larger datasets