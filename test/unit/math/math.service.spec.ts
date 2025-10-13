import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from 'src/app.service';

describe('AppService', () => {
  let appService: AppService;

  beforeEach(async () => {
    // Створюємо модуль для тестування
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    appService = module.get<AppService>(AppService); // Отримуємо інстанс сервісу
  });

  it('should be defined', () => {
    expect(appService).toBeDefined(); // Перевіряємо, чи сервіс визначений
  });

  it('should return "Hello World!" when getHello is called', () => {
    expect(appService.getHello()).toBe('Hello World!'); // Перевіряємо, чи повертається правильний рядок
  });

  it('should return the sum of two numbers', () => {
    const result = appService.mathMethod(5, 3);
    expect(result).toBe(8); // Перевіряємо, чи правильно відбувається додавання
  });

  it('should return correct result for negative numbers', () => {
    const result = appService.mathMethod(-5, -3);
    expect(result).toBe(-8); // Перевіряємо додавання для від’ємних чисел
  });

  it('should handle zero correctly', () => {
    const result = appService.mathMethod(0, 5);
    expect(result).toBe(5); // Перевіряємо додавання з нулем
  });
});
