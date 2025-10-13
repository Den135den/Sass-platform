import { Test, TestingModule } from '@nestjs/testing';
import { DealListener } from 'src/product/deal/deal.listener';
import { DealService } from 'src/product/deal/deal.service';
import { Deal, DealStatus } from 'src/product/deal/entities/deal.entity';
import { DealStatus as DealEntityStatus } from 'src/product/deal/entities/deal.entity';
import { Client } from 'src/product/crm/entities/crm.entity';
import { deal } from 'test/mock/deal.mock';

describe('DealController (unit)', () => {
  let listener: DealListener;
  let service: DealService;

  const mockClient: Client = {
    id: deal.client.id!,
    name: deal.client.name!,
    email: 'john@example.com',
    phone: '123456789',
    isActive: true,
    deals: [],
    interections: [],
  };

  const result: Deal = {
    ...deal,
    id: 1,
    status: DealEntityStatus.OPEN,
    createdAt: new Date(deal.createdAt!),
    updatedAt: new Date(deal.updatedAt!),
    client: mockClient,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DealListener],
      providers: [
        {
          provide: DealService,
          useValue: {
            createDeal: jest.fn(),
            getDeals: jest.fn(),
            getAllDeals: jest.fn(),
            updateDeal: jest.fn(),
            deleteDeal: jest.fn(),
          },
        },
      ],
    }).compile();

    listener = module.get<DealListener>(DealListener);
    service = module.get<DealService>(DealService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(listener).toBeDefined();
  });

  it('should create deal', async () => {
    jest.spyOn(service, 'createDeal').mockResolvedValue(result);
    const response = await listener.handleDealCreated(deal);
    expect(service.createDeal).toHaveBeenCalledWith(deal);
    expect(response).toEqual(result);
  });

  it('should get one deal', async () => {
    jest.spyOn(service, 'getDeals').mockResolvedValue([result]);
    const response = await listener.getDeal(deal.id);
    expect(service.getDeals).toHaveBeenCalledWith(deal.id);
    expect(response).toEqual([result]);
  });

  it('should get all deal', async () => {
    jest.spyOn(service, 'getAllDeals').mockResolvedValue([result]);
    const response = await listener.allDeal();
    expect(service.getAllDeals).toHaveBeenCalledWith();
    expect(response).toEqual([result]);
  });

  it('should update deal', async () => {
    const payload = { id: 1, status: DealEntityStatus.OPEN };

    const updatedDeal: Deal = {
      ...result,
      status: payload.status,
    };
    jest.spyOn(service, 'updateDeal').mockResolvedValue(updatedDeal);
    const response = await listener.updateDeal(payload);
    expect(service.updateDeal).toHaveBeenCalledWith(payload);
    expect(response).toEqual(updatedDeal);
  });

  it('should delete deal', async () => {
    jest.spyOn(service, 'deleteDeal').mockResolvedValue(result);
    const response = await listener.deleteDeal(deal.id);
    expect(service.deleteDeal).toHaveBeenCalledWith(deal.id);
    expect(response).toEqual(result);
  });
});
