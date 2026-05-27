'use client';

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDumbbell, 
  faHome, 
  faChartSimple, 
  faGear,
  faPlus,
  faServer,
  faTimes,
  faSpinner
} from '@fortawesome/free-solid-svg-icons';

// Tipos para nuestros datos
interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  description: string;
}

export default function Home() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Estado para controlar el modal del formulario
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Estado para los campos del formulario
  const [formData, setFormData] = useState({
    name: '',
    muscleGroup: '',
    equipment: '',
    description: ''
  });

  // Función para cargar los ejercicios
  const fetchExercises = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/exercises')
      .then(res => res.json())
      .then(data => {
        setExercises(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error conectando al backend", err);
        setLoading(false);
      });
  };

  // Cargar datos al iniciar
  useEffect(() => {
    fetchExercises();
  }, []);

  // Función para manejar el envío del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/exercises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        // Limpiar formulario, cerrar modal y recargar lista
        setFormData({ name: '', muscleGroup: '', equipment: '', description: '' });
        setIsModalOpen(false);
        fetchExercises();
      } else {
        console.error("Error al guardar el ejercicio");
      }
    } catch (error) {
      console.error("Error de red", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12 flex flex-col items-center pb-24 relative">
      {/* Cabecera Responsiva */}
      <header className="w-full max-w-4xl pt-4 pb-8 md:pb-12 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            V<span className="text-primary">-</span>REPS
          </h1>
          <p className="text-muted-foreground font-medium mt-2 text-sm md:text-base">
            Eleva tu entrenamiento al siguiente nivel.
          </p>
        </div>
        
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full glass flex items-center justify-center text-primary text-2xl md:text-3xl shadow-[0_0_25px_rgba(59,130,246,0.2)]">
          <FontAwesomeIcon icon={faDumbbell} />
        </div>
      </header>

      {/* Contenido Principal */}
      <section className="w-full max-w-4xl space-y-6">
        <div className="flex justify-between items-end border-b border-border pb-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            Tus Ejercicios
          </h2>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-full font-bold hover:bg-primary/90 hover:scale-105 transition-all shadow-lg text-sm md:text-base cursor-pointer"
          >
            <FontAwesomeIcon icon={faPlus} />
            <span className="hidden md:inline">Añadir Ejercicio</span>
          </button>
        </div>

        {loading ? (
          <div className="w-full h-40 glass rounded-2xl flex items-center justify-center animate-pulse">
            <FontAwesomeIcon icon={faServer} className="text-muted-foreground text-2xl mr-3 animate-bounce" />
            <span className="text-muted-foreground font-medium">Sincronizando...</span>
          </div>
        ) : exercises.length === 0 ? (
          <div className="w-full h-40 glass rounded-2xl flex flex-col items-center justify-center text-center p-6 border-dashed border-2 border-border">
            <FontAwesomeIcon icon={faDumbbell} className="text-muted-foreground text-4xl mb-3 opacity-50" />
            <p className="text-muted-foreground">No tienes ejercicios aún. ¡Es hora de sudar!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise) => (
              <div 
                key={exercise.id} 
                className="glass rounded-2xl p-6 hover:-translate-y-2 hover:shadow-[0_15px_40px_-10px_rgba(59,130,246,0.15)] transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {exercise.name}
                    </h3>
                    <span className="text-xs px-3 py-1 bg-foreground/5 rounded-full font-bold tracking-wide border border-border">
                      {exercise.muscleGroup}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {exercise.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center text-sm font-semibold text-primary">
                  <FontAwesomeIcon icon={faDumbbell} className="mr-2" />
                  {exercise.equipment || 'Libre'}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MODAL: Formulario para añadir ejercicio */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 border-border">
            
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
            >
              <FontAwesomeIcon icon={faTimes} className="text-xl" />
            </button>
            
            <h2 className="text-2xl font-bold mb-6">Nuevo Ejercicio</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Nombre</label>
                <input 
                  required
                  type="text" 
                  placeholder="Ej: Sentadilla Libre"
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Músculo Principal</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Ej: Piernas"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    value={formData.muscleGroup}
                    onChange={(e) => setFormData({...formData, muscleGroup: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Equipamiento</label>
                  <input 
                    type="text" 
                    placeholder="Ej: Barra"
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    value={formData.equipment}
                    onChange={(e) => setFormData({...formData, equipment: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Instrucciones</label>
                <textarea 
                  rows={3}
                  placeholder="Técnica correcta..."
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-xl font-bold text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faPlus} />}
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Barra de navegación flotante */}
      <div className="fixed bottom-6 w-[calc(100%-2rem)] md:w-[400px] h-16 glass rounded-full flex justify-around items-center px-6 shadow-2xl z-50">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary cursor-pointer hover:bg-primary transition-colors hover:text-white group relative">
          <FontAwesomeIcon icon={faHome} />
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-foreground text-background text-xs px-3 py-1 rounded-full font-bold">Inicio</span>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground cursor-pointer hover:text-foreground transition-colors group relative">
          <FontAwesomeIcon icon={faChartSimple} />
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-foreground text-background text-xs px-3 py-1 rounded-full font-bold">Progreso</span>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground cursor-pointer hover:text-foreground transition-colors group relative">
          <FontAwesomeIcon icon={faGear} />
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-foreground text-background text-xs px-3 py-1 rounded-full font-bold">Ajustes</span>
        </div>
      </div>
    </main>
  );
}
