import { readFileSync } from 'fs';
import { ProducerService } from './producer.service';

jest.mock('fs', () => ({
  readFileSync: jest.fn(),
}));

const mockReadFileSync = jest.mocked(readFileSync);

describe('ProducerService', () => {
  let producerService: ProducerService;

  beforeEach(() => {
    producerService = new ProducerService();
    mockReadFileSync.mockReset();
  });

  describe('getFilteredUsers', () => {
    it('should return only users strictly older than 18', () => {
      const raw = JSON.stringify([
        { id: 1, name: 'Adult', age: 25 },
        { id: 2, name: 'Minor', age: 17 },
        { id: 3, name: 'Edge', age: 18 },
      ]);
      mockReadFileSync.mockReturnValue(raw);

      const result = producerService.getFilteredUsers();

      expect(result.users).toEqual([{ id: 1, name: 'Adult', age: 25 }]);
    });
  });
});
