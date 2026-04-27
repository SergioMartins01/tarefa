<?php

namespace App\Repositories;

use App\Models\User;

class UserRepository
{
    public function all()
    {
        return User::orderBy('id')->get();
    }

    public function find($id)
    {
        return User::find($id);
    }

    public function create($data)
    {
        return User::create($data);
    }

    public function update($id, $data)
    {
        $user = User::find($id);
        if (!$user) {
            return null;
        }

        $user->update($data);
        return $user;
    }

    public function delete($id)
    {
        $user = User::find($id);
        if (!$user) {
            return false;
        }

        return (bool) $user->delete();
    }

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
}
