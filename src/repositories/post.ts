import Post from "../database/models/post";

export class PostRepository {
    async create(data: Partial<Post>): Promise<Post> {
        return await Post.create(data);
    }

    async findAll(): Promise<Post[]> {
        return await Post.findAll({ order: [["created_at", "DESC"]] });
    }

    async findById(id: string): Promise<Post | null> {
        return await Post.findByPk(id);
    }

    async update(id: string, data: Partial<Post>): Promise<boolean> {
        const post = await Post.findByPk(id);
        if (!post) return false;
        await post.update(data);
        return true;
    }

    async delete(id: string): Promise<boolean> {
        const post = await Post.findByPk(id);
        if (!post) return false;
        await post.destroy();
        return true;
    }
}
