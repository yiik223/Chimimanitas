import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity.js'; 
import { Category } from '../categories/entities/category.entity.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';




@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly repo: Repository<Product>,
    @InjectRepository(Category) private readonly categories: Repository<Category>,
  ) {}

  private async getCategory(id: string) {
    const category = await this.categories.findOneBy({ id });
    if (!category) throw new NotFoundException(`Categoría ${id} no existe`);
    return category;
  }

  async create(dto: CreateProductDto) {
    const { categoryId, ...data } = dto;
    const product = this.repo.create(data);
    if (categoryId) product.category = await this.getCategory(categoryId);
    return this.repo.save(product);
  }

  findAll() {
    return this.repo.find({ relations: { category: true }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const product = await this.repo.findOne({ where: { id }, relations: { category: true } });
    if (!product) throw new NotFoundException(`Producto ${id} no existe`);
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    const { categoryId, ...data } = dto;
    Object.assign(product, data);
    if (categoryId) product.category = await this.getCategory(categoryId);
    return this.repo.save(product);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    await this.repo.remove(product);
  }
}