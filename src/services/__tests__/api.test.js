import SwapiService from '../api.js';

// Mock fetch globally
global.fetch = jest.fn();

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

    it('should throw error on failed request', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      await expect(SwapiService.request('/people/999'))
        .rejects.toThrow('HTTP error! status: 404');
    });

    it('should use cached data when available', async () => {
      const mockData = { name: 'Luke Skywalker' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      // First request
      await SwapiService.request('/people/1');
      // Second request should use cache
      const result = await SwapiService.request('/people/1');

      expect(fetch).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockData);
    });
  });

  describe('getList method', () => {
    it('should fetch list with pagination', async () => {
      const mockData = {
        results: [{ name: 'Luke Skywalker' }],
        count: 1,
        next: null,
        previous: null
      };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.getList('people', 2);

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/people/?page=2');
      expect(result).toEqual(mockData);
    });

    it('should fetch list with search parameter', async () => {
      const mockData = {
        results: [{ name: 'Luke Skywalker' }],
        count: 1
      };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.getList('people', 1, 'luke');

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/people/?page=1&search=luke');
      expect(result).toEqual(mockData);
    });
  });

  describe('getDetail method', () => {
    it('should fetch single item detail', async () => {
      const mockData = { name: 'Luke Skywalker', height: '172' };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.getDetail('people', 1);

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/people/1');
      expect(result).toEqual(mockData);
    });
  });

  describe('extractIdFromUrl method', () => {
    it('should extract ID from SWAPI URL', () => {
      const url = 'https://swapi.dev/api/people/1/';
      const id = SwapiService.extractIdFromUrl(url);
      expect(id).toBe('1');
    });

    it('should extract ID from URL without trailing slash', () => {
      const url = 'https://swapi.dev/api/people/42';
      const id = SwapiService.extractIdFromUrl(url);
      expect(id).toBe('42');
    });
  });

  describe('getPeople method', () => {
    it('should fetch people with details', async () => {
      const mockListData = {
        results: [{
          name: 'Luke Skywalker',
          url: 'https://swapi.dev/api/people/1/'
        }],
        count: 1
      };
      const mockDetailData = {
        name: 'Luke Skywalker',
        height: '172',
        mass: '77'
      };

      fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockListData,
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockDetailData,
        });

      const result = await SwapiService.getPeople();

      expect(fetch).toHaveBeenCalledTimes(2);
      expect(result.results[0]).toEqual({
        name: 'Luke Skywalker',
        url: 'https://swapi.dev/api/people/1/',
        height: '172',
        mass: '77',
        uid: '1'
      });
    });
  });

  describe('getFilms method', () => {
    it('should fetch films without pagination', async () => {
      const mockData = {
        results: [{
          title: 'A New Hope',
          url: 'https://swapi.dev/api/films/1/'
        }]
      };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.getFilms();

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/films/');
      expect(result.results[0].uid).toBe('1');
    });

    it('should fetch films with search', async () => {
      const mockData = {
        results: [{
          title: 'A New Hope',
          url: 'https://swapi.dev/api/films/1/'
        }]
      };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await SwapiService.getFilms('hope');

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/api/films/?search=hope');
    });
  });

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

  describe('error handling', () => {
    it('should handle network errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(SwapiService.request('/people/1'))
        .rejects.toThrow('Network error');
    });

    it('should handle detail fetch errors in getResourceWithDetails', async () => {
      const mockListData = {
        results: [{
          name: 'Luke Skywalker',
          url: 'https://swapi.dev/api/people/1/'
        }]
      };

      fetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockListData,
        })
        .mockRejectedValueOnce(new Error('Detail fetch failed'));

      const result = await SwapiService.getPeople();

      expect(result.results[0]).toEqual({
        name: 'Luke Skywalker',
        url: 'https://swapi.dev/api/people/1/',
        uid: '1'
      });
    });
  });
});