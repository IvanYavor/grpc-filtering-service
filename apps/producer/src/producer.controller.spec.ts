import { Test, TestingModule } from '@nestjs/testing';
import { ProducerController } from './producer.controller';
import { ProducerService } from './producer.service';

describe('ProducerController', () => {
  let producerController: ProducerController;
  let producerService: ProducerService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProducerController],
      providers: [ProducerService],
    }).compile();

    producerController = app.get<ProducerController>(ProducerController);
    producerService = app.get<ProducerService>(ProducerService);
  });

  describe('getFilteredUsers', () => {
    it('should delegate to ProducerService.getFilteredUsers', () => {
      const payload = {
        users: [{ id: 1, name: 'Alice', age: 25 }],
      };
      const spy = jest
        .spyOn(producerService, 'getFilteredUsers')
        .mockReturnValue(payload);

      expect(producerController.getFilteredUsers()).toBe(payload);
      expect(spy).toHaveBeenCalledTimes(1);
    });
  });
});
