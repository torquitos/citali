import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfesionalForm from '../../components/profesionales/ProfesionalForm';
import { crearProfesional } from '../../api/profesionales.api';
import { ToastContext } from '../../context/ToastContext';

export default function ProfesionalNewPage() {
  const navigate = useNavigate();
  const { toast } = useContext(ToastContext);
  const [loading, setLoading] = useState(false);

  const handleSave = async (data) => {
    setLoading(true);
    try {
      await crearProfesional(data);
      toast.success('Profesional creado exitosamente');
      navigate('/profesionales');
    } catch {
      toast.error('Error al crear el profesional');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-text">Nuevo profesional</h1>
        <p className="text-text-secondary text-sm">Registra un nuevo profesional en el sistema</p>
      </div>
      <ProfesionalForm onSave={handleSave} loading={loading} />
    </div>
  );
}
