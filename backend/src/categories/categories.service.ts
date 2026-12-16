import { Injectable,ConflictException,NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Injectable()
export class CategoriesService {
  constructor(@InjectRepository(Category) private readonly repo: Repository<Category>) {}

  private async ensureNameFree(name: string, exceptId?: string) {
    const existing = await this.repo.findOneBy({ name });
    if (existing && existing.id !== exceptId) {
      throw new ConflictException(`La categoría "${name}" ya existe`);
    }
  }

  async create(dto: CreateCategoryDto) {
    await this.ensureNameFree(dto.name);
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ order: { name: 'ASC' } });
  }
  async findOne(id: string) {
    const category = await this.repo.findOneBy({ id });
    if (!category) throw new NotFoundException(`Categoría ${id} no existe`);
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto) {
    const category = await this.findOne(id);
    if (dto.name) await this.ensureNameFree(dto.name, id);
    Object.assign(category, dto);
    return this.repo.save(category);
  }

  async remove(id: string) {
    const category = await this.findOne(id);
    await this.repo.remove(category);
  }



}
