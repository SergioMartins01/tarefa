import requests

USERS_API = "http://localhost:8000/api/users"
PRODUCTS_API = "http://localhost:3001/api/products"

class OrderService:

    def __init__(self, repo):
        self.repo = repo

    def create(self, data):
        total = 0.0

        for item in data.items:
            product_id = int(item.product_id)
            quantidade = int(item.quantidade)

            product_res = requests.get(f"{PRODUCTS_API}/{product_id}", timeout=10)
            if product_res.status_code != 200:
                raise Exception(f"Produto {product_id} nao encontrado")

            product = product_res.json()
            total += float(product["preco"]) * quantidade

        debit_res = requests.post(
            f"{USERS_API}/{int(data.user_id)}/debit",
            json={"valor": total},
            timeout=10,
        )

        if debit_res.status_code != 200:
            try:
                err = debit_res.json().get("erro", "Falha ao debitar saldo")
            except Exception:
                err = "Falha ao debitar saldo"
            raise Exception(err)

        for item in data.items:
            product_id = int(item.product_id)
            quantidade = int(item.quantidade)

            buy_res = requests.post(
                f"{PRODUCTS_API}/{product_id}/buy",
                json={"qtd": quantidade},
                timeout=10,
            )

            if buy_res.status_code != 200:
                try:
                    err = buy_res.json().get("erro", "Falha ao baixar estoque")
                except Exception:
                    err = "Falha ao baixar estoque"
                raise Exception(err)

        return self.repo.create(int(data.user_id), total)

    def list(self):
        return self.repo.list()

    def delete(self, id):
        deleted = self.repo.delete(id)
        if not deleted:
            raise Exception("Pedido nao encontrado")
        return {"ok": True}