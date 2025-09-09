/*import React from "react";
import { useForm } from "react-hook-form";

type ModalPreguntaProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { text: string; encuestaId: number }) => void;
  encuestas: { id: number; titulo: string }[];
  initialData?: { text: string; encuestaId: number };
};

const ModalPregunta: React.FC<ModalPreguntaProps> = ({ isOpen, onClose, onSubmit, encuestas, initialData }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || { text: "", encuestaId: encuestas[0]?.id || 0 }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">{initialData ? "Editar Pregunta" : "Nueva Pregunta"}</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label className="block mb-1">Pregunta</label>
            <input
              type="text"
              {...register("text", { required: "El texto de la pregunta es obligatorio" })}
              className="w-full border px-2 py-1 rounded"
            />
            {errors.text && <p className="text-red-500 text-sm">{errors.text.message}</p>}
          </div>
          <div className="mb-3">
            <label className="block mb-1">Encuesta</label>
            <select {...register("encuestaId", { valueAsNumber: true })} className="w-full border px-2 py-1 rounded">
              {encuestas.map(enc => (
                <option key={enc.id} value={enc.id}>{enc.titulo}</option>
              ))}
            </select>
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

export default ModalPregunta;*/
