import { Request, Response } from "express";
import { PostRepository } from "../repositories/post";

const repo = new PostRepository();

export class PostController {
    async create(req: Request, res: Response) {
        try {
            const post = await repo.create(req.body);
            res.status(201).json(post);
        } catch (err) {
            res.status(500).json({ error: err });
        }
    }

    async getAll(req: Request, res: Response) {
        const posts = await repo.findAll();
        res.json(posts);
    }

    async getOne(req: Request, res: Response) {
        const post = await repo.findById(req.params.id);
        if (!post) return res.status(404).json({ error: "Not found" });
        res.json(post);
    }

    async update(req: Request, res: Response) {
        const success = await repo.update(req.params.id, req.body);
        if (!success) return res.status(404).json({ error: "Not found" });
        res.json({ message: "Updated successfully" });
    }

    async delete(req: Request, res: Response) {
        const success = await repo.delete(req.params.id);
        if (!success) return res.status(404).json({ error: "Not found" });
        res.json({ message: "Deleted successfully" });
    }
}
