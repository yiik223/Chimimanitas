import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../../categories/entities/category.entity.js';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid') id: string;
  @Column() name: string;
  @Column({ type: 'text', nullable: true }) description?: string;
  @Column('int') price: number; // CLP no usa decimales
  @Column('int', { default: 0 }) stock: number;
  @Column({ nullable: true }) imageUrl?: string;
  @Column({ default: true }) isActive: boolean;
  @ManyToOne(() => Category, (c) => c.products, { nullable: true, onDelete: 'SET NULL' })
  category?: Category;
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}