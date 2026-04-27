<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\UserService;

class UserController extends Controller
{
    public function __construct(private UserService $service) {}

    public function index()
    {
        return response()->json($this->service->list());
    }

    public function show($id)
    {
        $user = $this->service->find($id);
        if (!$user) {
            return response()->json(['erro' => 'Usuario nao encontrado'], 404);
        }

        return response()->json($user);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nome' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'saldo' => 'nullable|numeric|min:0',
        ]);

        $user = $this->service->create($data);
        return response()->json($user, 201);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'nome' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $id,
            'saldo' => 'sometimes|numeric|min:0',
        ]);

        $user = $this->service->update($id, $data);
        if (!$user) {
            return response()->json(['erro' => 'Usuario nao encontrado'], 404);
        }

        return response()->json($user);
    }

    public function destroy($id)
    {
        $deleted = $this->service->delete($id);
        if (!$deleted) {
            return response()->json(['erro' => 'Usuario nao encontrado'], 404);
        }

        return response()->json(['ok' => true]);
    }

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
}
