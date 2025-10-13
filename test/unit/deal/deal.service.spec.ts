import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Client } from 'src/product/crm/entities/crm.entity';
import { DealService } from 'src/product/deal/deal.service';
import { deal } from 'test/mock/deal.mock';
import { Deal } from 'src/product/deal/entities/deal.entity';

describe('DealService (unit)', () => {
  let service: DealService;
  let dealRepo: jest.Mocked<any>;
  let clientRepo: jest.Mocked<any>;

  beforeEach(async () => {
    const mockDealRepo = {
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
      delete: jest.fn(),
      create: jest.fn(),
    };

    const mockClientRepo = {
      save: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
      delete: jest.fn(),
      merge: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DealService,
        {
          provide: getRepositoryToken(Deal),
          useValue: mockDealRepo,
        },
        {
          provide: getRepositoryToken(Client),
          useValue: mockClientRepo,
        },
      ],
    }).compile();

    service = module.get<DealService>(DealService);
    dealRepo = module.get(getRepositoryToken(Deal));
    clientRepo = module.get(getRepositoryToken(Client));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create deal', async () => {
    const client = { ...deal.client };
    const createdDeal = { ...deal, id: 1 };

    dealRepo.create.mockReturnValue(createdDeal);
    clientRepo.findOne.mockResolvedValue(client);
    clientRepo.merge.mockReturnValue({ ...client, ...deal.client });
    clientRepo.save.mockResolvedValue(client);
    dealRepo.save.mockResolvedValue(createdDeal);

    const result = await service.createDeal(deal);

    expect(clientRepo.findOne).toHaveBeenCalledWith({
      where: { id: client.id },
    });
    expect(clientRepo.merge).toHaveBeenCalledWith(client, deal.client);
    expect(clientRepo.save).toHaveBeenCalled();
    expect(dealRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        title: deal.title,
        amount: deal.amount,
        stage: deal.stage,
        status: deal.status,
        client: expect.objectContaining({ id: client.id }),
      }),
    );

    expect(result).toEqual(createdDeal);
  });

  it('should get one deal', async () => {
    dealRepo.findOne.mockReturnValue(deal);

    const result = await service.getDeals(deal.id);

    expect(dealRepo.findOne).toHaveBeenCalledWith({
      where: { id: deal.id },
      relations: ['client'],
    });

    expect(result).toEqual(deal);
  });

  it('should get all deal', async () => {
    dealRepo.find.mockReturnValue(deal);
    const result = await service.getAllDeals();
    expect(dealRepo.find).toHaveBeenCalledWith({
      relations: ['client'],
    });

    expect(result).toEqual(deal);
  });

  it('should update deal', async () => {
    const payload = {
      id: deal.id!,
      bodyTasks: { title: 'Updated Title' },
    };

    dealRepo.findOne.mockResolvedValue(deal);

    const updatedDeal = { ...deal, ...payload.bodyTasks };
    dealRepo.save.mockResolvedValue(updatedDeal);

    const result = await service.updateDeal(payload);

    expect(dealRepo.findOne).toHaveBeenCalledWith({
      where: { id: payload.id },
    });

    expect(dealRepo.save).toHaveBeenCalledWith(updatedDeal);
    expect(result).toEqual(updatedDeal);
  });
});
