import { UserModel } from "../models/Users.js";

export class UserController {
  static async getAll(req, res, next) {
    try {
      const result = await UserModel.getAll();

      return res.status(200).json({
        ok: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await UserModel.getById(id);

      if (!result) {
        return res.status(404).json({
          ok: false,
          message: "Usuario no encontrado",
        });
      }

      return res.status(200).json({
        ok: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static async createUser(req, res, next) {
    try {
      const newUser = await UserModel.createUser(req.body);
      return res.status(201).json({
        ok: true,
        message: "Usuario creado exitosamente",
        data: newUser,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateUser(req, res, next) {
    try {
      const { id } = req.params;
      const updatedUser = await UserModel.updateUser(id, req.body);

      if (!updatedUser) {
        return res.status(404).json({
          ok: false,
          message: "No se encontro usuario para actualizar",
        });
      }

      return res.status(201).json({
        ok: true,
        message: "Usuario actualizado correctamente",
        data: updatedUser,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      const deletedUser = await UserModel.deleteUser(id);

      if (!deletedUser) {
        return res.status(404).json({
          ok: false,
          message: "No se encontro el usuario para eliminar",
        });
      }

      return res.status(200).json({
        ok: true,
        message: "Usuario eliminado correctamente",
      });
    } catch (error) {
      next(error);
    }
  }
}
