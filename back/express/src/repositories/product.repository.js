import prisma from '../config/prisma.js';

export const ProductRepository = {
    async all() {
        return prisma.product.findMany({ orderBy: { id: 'asc' } });
    },

    async find(id) {
        return prisma.product.findUnique({ where: { id } });
    },

    async create(data) {
        return prisma.product.create({ data });
    },

    async update(id, data) {
        return prisma.product.update({ where: { id }, data });
    },

    async delete(id) {
        return prisma.product.delete({ where: { id } });
    },

    async decreaseStock(id, qtd) {
        const product = await this.find(id);

        if (!product) {
            throw new Error('Produto nao encontrado');
        }

        if (qtd <= 0) {
            throw new Error('Quantidade invalida');
        }

        if (product.estoque < qtd) {
            throw new Error('Estoque insuficiente');
        }

        return prisma.product.update({
            where: { id },
            data: { estoque: { decrement: qtd } },
        });
    },
};
