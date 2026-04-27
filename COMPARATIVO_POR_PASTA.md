# Comparativo por pasta

## back/express

### src/controllers/product.controller.js

Antes:
```js
export const getOne = async (req, res) => {
  //TODO - DESENVOLVA AQUI
};

export async function create(req, res) {
  try {
    //TODO - DESENVOLVA AQUI
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao criar produto" });
  }
}
```

Depois:
```js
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
```

### src/services/product.service.js

Antes:
```js
export const ProductService = {
    //TODO - DESENVOLVA AQUI
};
```

Depois:
```js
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
```

### src/repositories/product.repository.js

Antes:
```js
export const ProductRepository = {
    //TODO - DESENVOLVA AQUI
};
```

Depois:
```js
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
    if (!product) throw new Error('Produto nao encontrado');
    if (qtd <= 0) throw new Error('Quantidade invalida');
    if (product.estoque < qtd) throw new Error('Estoque insuficiente');

    return prisma.product.update({
      where: { id },
      data: { estoque: { decrement: qtd } },
    });
  },
};
```

## back/laravel

### app/Http/Controllers/UserController.php

Antes:
```php
public function index()
{
    //TODO - DESENVOLVA AQUI
}
```

Depois:
```php
public function index()
{
    return response()->json($this->service->list());
}
```

Antes:
```php
public function show($id)
{
    //TODO - DESENVOLVA AQUI
}
```

Depois:
```php
public function show($id)
{
    $user = $this->service->find($id);
    if (!$user) {
        return response()->json(['erro' => 'Usuario nao encontrado'], 404);
    }

    return response()->json($user);
}
```

Antes:
```php
public function debit(Request $request, $id) {
    try {
        //TODO - DESENVOLVA AQUI
    } catch (\Exception $e) {
        return response()->json(['erro' => $e->getMessage()], 400);
    }
}
```

Depois:
```php
public function debit(Request $request, $id) {
    try {
        $data = $request->validate([
            'valor' => 'required|numeric|min:0.01',
        ]);

        return response()->json($this->service->debit($id, $data['valor']));
    } catch (\Exception $e) {
        return response()->json(['erro' => $e->getMessage()], 400);
    }
}
```

### app/Services/UserService.php

Antes:
```php
public function list()
{
    //TODO - DESENVOLVA AQUI
}
```

Depois:
```php
public function list()
{
    return $this->repo->all();
}
```

### app/Repositories/UserRepository.php

Antes:
```php
public function debit($id, $valor)
{
    //TODO - DESENVOLVA AQUI
}
```

Depois:
```php
public function debit($id, $valor)
{
    $user = User::find($id);
    if (!$user) {
        throw new \Exception('Usuario nao encontrado');
    }

    if ($valor <= 0) {
        throw new \Exception('Valor de debito invalido');
    }

    if ($user->saldo < $valor) {
        throw new \Exception('Saldo insuficiente');
    }

    $user->saldo -= $valor;
    $user->save();

    return $user;
}
```

## back/fastapi

### app/controllers/order_controller.py

Antes:
```py
router = APIRouter(prefix="/orders", tags=["orders"])
```

Depois:
```py
router = APIRouter(prefix="/api/orders", tags=["orders"])
```

Antes:
```py
@router.get("/")
def list_all(db: Session = Depends(get_db)):
    #TODO - DESENVOLVA AQUI
```

Depois:
```py
@router.get("/")
def list_all(db: Session = Depends(get_db)):
    repo = OrderRepository(db)
    service = OrderService(repo)
    return service.list()
```

### app/services/order_service.py

Antes:
```py
PRODUCTS_API = "http://localhost:3000/products"
```

Depois:
```py
PRODUCTS_API = "http://localhost:3001/api/products"
```

Antes:
```py
def create(self, data):
    #TODO - DESENVOLVA AQUI
```

Depois:
```py
def create(self, data):
    total = 0.0
    # consulta produtos, calcula total, debita saldo, baixa estoque e grava pedido
```

### app/repositories/order_repository.py

Antes:
```py
def create(self, user_id, total):
    #TODO - DESENVOLVA AQUI
```

Depois:
```py
def create(self, user_id, total):
    order = Order(user_id=user_id, total=total)
    self.db.add(order)
    self.db.commit()
    self.db.refresh(order)
    return order
```

### alembic/versions/7b1161d43a2b_create_orders_table.py

Antes:
```py
def upgrade() -> None:
    pass
```

Depois:
```py
def upgrade() -> None:
    op.create_table(
        'orders',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=True),
        sa.Column('total', sa.Float(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
```