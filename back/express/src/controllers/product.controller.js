import { ProductService } from '../services/product.service.js';

export const getAll = async (req, res) => {
  const products = await ProductService.getAll();
  res.json(products);
};

export const getOne = async (req, res) => {
  try {
    const product = await ProductService.getOne(Number(req.params.id));
    res.json(product);
  } catch (e) {
    res.status(404).json({ erro: e.message });
  }
};

export async function create(req, res) {
  try {
    const created = await ProductService.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao criar produto" });
  }
}

export const update = async (req, res) => {
  try {
    res.json(await ProductService.update(Number(req.params.id), req.body));
  } catch (e) {
    res.status(404).json({ erro: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    res.json(await ProductService.delete(Number(req.params.id)));
  } catch (e) {
    res.status(404).json({ erro: e.message });
  }
};

export const buy = async (req, res) => {
  try {
    res.json(await ProductService.buy(Number(req.params.id), req.body.qtd));
  } catch (e) {
    res.status(400).json({ erro: e.message });
  }
};
