
const BASE_URL = 'http://localhost:3001/api';

class SwapiService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; 
  }

  async request(endpoint) {
    try {
      const cacheKey = endpoint;
      const cached = this.cache.get(cacheKey);
      
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      const response = await fetch(`${BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      this.cache.set(cacheKey, {
        data,
        timestamp: Date.now()
      });
      
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getList(resource, page = 1, search = '') {
    let endpoint = `/${resource}/?page=${page}`;
    if (search) {
      endpoint = `/${resource}/?page=${page}&search=${search}`;
    }
    return this.request(endpoint);
  }

  async getDetail(resource, id) {
    return this.request(`/${resource}/${id}`);
  }

  extractIdFromUrl(url) {
    return url.split('/').filter(Boolean).pop();
  }

  async getResourceWithDetails(resource, page = 1, search = '', shouldFetchDetails = true) {
    const result = await this.getList(resource, page, search);
    
    if (!shouldFetchDetails || !result.results || result.results.length === 0) {
      return result;
    }

    try {
      const detailedResults = await Promise.all(
        result.results.map(async (item) => {
          try {
            const itemId = this.extractIdFromUrl(item.url);
            const detail = await this.getDetail(resource, itemId);
            return {
              ...item,
              ...detail,
              uid: itemId
            };
          } catch (error) {
            console.error(`Failed to fetch details for ${resource}:`, error);
            return { ...item, uid: this.extractIdFromUrl(item.url) };
          }
        })
      );
      
      result.results = detailedResults;
    } catch (error) {
      console.error(`Failed to fetch detailed ${resource}:`, error);
    }
    
    return result;
  }


  async getPeople(page = 1, search = '') {
    return this.getResourceWithDetails('people', page, search);
  }

  async getPersonDetail(id) {
    return this.getDetail('people', id);
  }

  async getPlanets(page = 1, search = '') {
    return this.getResourceWithDetails('planets', page, search);
  }

  async getPlanetDetail(id) {
    return this.getDetail('planets', id);
  }

  async getFilms(search = '') {
    let endpoint = '/films/';
    if (search) {
      endpoint = `/films/?search=${search}`;
    }
    const result = await this.request(endpoint);
    if (result.results) {
      result.results = result.results.map(film => ({
        ...film,
        uid: this.extractIdFromUrl(film.url)
      }));
    }
    return result;
  }

  async getFilmDetail(id) {
    return this.getDetail('films', id);
  }

  async getSpecies(page = 1, search = '') {
    return this.getResourceWithDetails('species', page, search);
  }

  async getSpeciesDetail(id) {
    return this.getDetail('species', id);
  }

  async getVehicles(page = 1, search = '') {
    return this.getResourceWithDetails('vehicles', page, search);
  }

  async getVehicleDetail(id) {
    return this.getDetail('vehicles', id);
  }

  async getStarships(page = 1, search = '') {
    return this.getResourceWithDetails('starships', page, search);
  }

  async getStarshipDetail(id) {
    return this.getDetail('starships', id);
  }

  clearCache() {
    this.cache.clear();
  }

  getCacheSize() {
    return this.cache.size;
  }
}


export default new SwapiService();