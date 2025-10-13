import { DealDto, DealStatus } from 'src/product/deal/dto/deal.dto';

export const deal: DealDto = {
  id: 1,
  title: 'Test Deal',
  amount: 1500.5,
  status: DealStatus.OPEN, // використовується enum DTO
  stage: 'Negotiation',
  client: { id: 4, name: 'John Doe' },
  createdAt: new Date('2025-09-20T10:00:00.000Z').toISOString(), // рядок
  updatedAt: new Date('2025-09-20T10:00:00.000Z').toISOString(), // рядок
};
