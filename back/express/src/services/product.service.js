import { ProductRepository } from '../repositories/product.repository.js';

export const ProductService = {
    async getAll() {
        return ProductRepository.all();
    },

    async getOne(id) {
        const product = await ProductRepository.find(id);
        if (!product) {
            throw new Error('Produto nao encontrado');
        }
        return product;
    },

    async create(payload) {
        return ProductRepository.create({
            nome: payload.nome,
            preco: Number(payload.preco),
            estoque: Number(payload.estoque),
        });
    },

    async update(id, payload) {
        await this.getOne(id);
        return ProductRepository.update(id, {
            ...(payload.nome !== undefined ? { nome: payload.nome } : {}),
            ...(payload.preco !== undefined ? { preco: Number(payload.preco) } : {}),
            ...(payload.estoque !== undefined ? { estoque: Number(payload.estoque) } : {}),
        });
    },

    async delete(id) {
        await this.getOne(id);
        return ProductRepository.delete(id);
    },

    async buy(id, qtd) {
        return ProductRepository.decreaseStock(id, Number(qtd));
    },
};
