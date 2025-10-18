// src/models/Post.ts
import { Model, Table, Column, DataType } from "sequelize-typescript";

@Table({
    tableName: "posts",
    timestamps: true,            // tự động createdAt và updatedAt
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})
export default class Post extends Model {
    @Column({
        type: DataType.UUID,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
        field: "id"
    })
    id!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
        field: "title"
    })
    title!: string;

    @Column({
        type: DataType.STRING(255),
        allowNull: false,
        unique: true,
        field: "slug"
    })
    slug!: string;

    @Column({
        type: DataType.TEXT,
        allowNull: false,
        field: "body"
    })
    body!: string;

    @Column({
        type: DataType.STRING(100),
        defaultValue: "anonymous",
        field: "author"
    })
    author!: string;

    @Column({
        type: DataType.ENUM('draft', 'published', 'archived'),
        defaultValue: 'draft',
        field: "status"
    })
    status!: 'draft' | 'published' | 'archived';

    @Column({
        type: DataType.JSON,
        allowNull: true,
        field: "tags"
    })
    tags?: string[];
}
