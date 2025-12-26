import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSeriesDto } from './dto/create-series.dto';
import { UpdateSeriesDto } from './dto/update-series.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Serie } from './entities/serie.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeriesService {
  constructor(
    @InjectRepository(Serie)
    private readonly serieRepository: Repository<Serie>,
  ) {}

  async create(createSeriesDto: CreateSeriesDto) {
    return await this.serieRepository.save(createSeriesDto);
  }

  async findAll() {
    return await this.serieRepository
      .createQueryBuilder('serie')
      .leftJoinAndSelect('serie.episodios', 'episodio')
      .select([
        'serie.id',
        'serie.titulo',
        'serie.genero',
        'serie.sinopsis',
        'serie.urlPortada',
        'episodio.numeroCapitulo',
        'episodio.titulo',
      ])
      .orderBy('serie.id', 'ASC')
      .getMany();
  }

  async findOne(id: number) {
    const serie = await this.serieRepository
      .createQueryBuilder('serie')
      .leftJoin('serie.episodios', 'episodio')
      .select([
        'serie.id',
        'serie.titulo',
        'serie.genero',
        'serie.sinopsis',
        'serie.urlPortada',
        'episodio.numeroCapitulo',
        'episodio.titulo',
      ])
      .where('serie.id = :id', { id })
      .getOne();

    if (!serie) {
      throw new NotFoundException(`Serie con ID ${id} no encontrada`);
    }

    return serie;
  }

  async update(id: number, updateSeriesDto: UpdateSeriesDto) {
    const serie = await this.serieRepository.findOneBy({ id });

    if (!serie) {
      throw new NotFoundException(`Serie con ID ${id} no encontrada`);
    }

    Object.assign(serie, updateSeriesDto);

    return await this.serieRepository.save(serie);
  }

  async remove(id: number) {
    const serie = await this.serieRepository.findOneBy({ id });

    if (!serie) {
      throw new NotFoundException(`Serie con ID ${id} no encontrada`);
    }
    return this.serieRepository.remove(serie);
  }
}
