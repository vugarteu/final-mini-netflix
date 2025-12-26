import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateEpisodioDto } from './dto/create-episodio.dto';
import { UpdateEpisodioDto } from './dto/update-episodio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Episodio } from './entities/episodio.entity';
import { Repository } from 'typeorm';
import { Serie } from 'src/series/entities/serie.entity';

@Injectable()
export class EpisodiosService {
  constructor(
    @InjectRepository(Episodio)
    private readonly episodioRepository: Repository<Episodio>,
    @InjectRepository(Serie)
    private readonly serieRepository: Repository<Serie>,
  ) {}

  async create(createEpisodioDto: CreateEpisodioDto) {
    const serie = await this.serieRepository.findOneBy({
      id: createEpisodioDto.serieId,
    });

    if (!serie) {
      throw new BadRequestException(
        `Serie con ID ${createEpisodioDto.serieId} no existe`,
      );
    }

    return await this.episodioRepository.save(createEpisodioDto);
  }

  async findAll() {
    return await this.episodioRepository
      .createQueryBuilder('episodio')
      .leftJoinAndSelect('episodio.serie', 'serie')
      .select([
        'episodio.id',
        'episodio.titulo',
        'episodio.numeroCapitulo',
        'episodio.duracion',
        'serie.titulo',
      ])
      .getMany();
  }

  async findOne(id: number) {
    const episodio = await this.episodioRepository
      .createQueryBuilder('episodio')
      .leftJoin('episodio.serie', 'serie')
      .select([
        'episodio.id',
        'episodio.titulo',
        'episodio.numeroCapitulo',
        'episodio.duracion',
        'serie.titulo',
      ])
      .where('episodio.id = :id', { id })
      .getOne();

    if (!episodio) {
      throw new NotFoundException(`Episodio con ID ${id} no encontrado`);
    }

    return episodio;
  }

  async update(id: number, updateEpisodioDto: UpdateEpisodioDto) {
    const episodio = await this.episodioRepository.findOneBy({ id });

    if (!episodio) {
      throw new NotFoundException(`Episodio con ID ${id} no encontrado`);
    }

    if (
      updateEpisodioDto.serieId !== undefined &&
      updateEpisodioDto.serieId !== null
    ) {
      const serie = await this.serieRepository.findOneBy({
        id: Number(updateEpisodioDto.serieId),
      });

      if (!serie) {
        throw new BadRequestException(
          `Serie con ID ${updateEpisodioDto.serieId} no existe`,
        );
      }
    }

    Object.assign(episodio, updateEpisodioDto);

    return await this.episodioRepository.save(episodio);
  }

  async remove(id: number) {
    const episodio = await this.findOne(id);
    await this.episodioRepository.remove(episodio);
    return episodio;
  }
}
