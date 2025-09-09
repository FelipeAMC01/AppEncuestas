/*import React from "react";
import { useForm } from "react-hook-form";

type ModalEncuestaProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { titulo: string; descripcion: string }) => void;
  initialData?: { titulo: string; descripcion: string };
};

const ModalEncuesta: React.FC<ModalEncuestaProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || { titulo: "", descripcion: "" }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">{initialData ? "Editar Encuesta" : "Nueva Encuesta"}</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="block mb-1">Título</label>
            <input
              type="text"
              {...register("titulo", { required: "El título es obligatorio" })}
              className="w-full border px-2 py-1 rounded"
            />
            {errors.titulo && <p className="text-red-500 text-sm">{errors.titulo.message}</p>}
          </div>
          <div className="mb-3">
            <label className="block mb-1">Descripción</label>
            <textarea
              {...register("descripcion")}
              className="w-full border px-2 py-1 rounded"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">{initialData ? "Guardar" : "Crear"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalEncuesta;*/
