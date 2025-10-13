import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from 'src/app.service';

describe('MathTest', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();
    service = module.get<AppService>(AppService);

    console.log('service', service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should add number', () => {
    expect(service.mathMethod(5, 5)).toBe(10);
  });
});
