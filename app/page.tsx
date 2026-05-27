'use client';

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDumbbell, 
  faHome, 
  faChartSimple, 
  faGear,
  faPlus,
  faServer
} from '@fortawesome/free-solid-svg-icons';

// Tipos para nuestros datos de Prisma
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

  // Efecto para consultar el backend
  useEffect(() => {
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
  }, []);

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12 flex flex-col items-center pb-24">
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

      {/* Contenido Principal - Grid Adaptable a PC, Tablet y Móvil */}
      <section className="w-full max-w-4xl space-y-6">
        <div className="flex justify-between items-end border-b border-border pb-4">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            Tus Ejercicios
          </h2>
          <button className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold hover:bg-primary/20 transition-colors text-sm md:text-base">
            <FontAwesomeIcon icon={faPlus} />
            <span className="hidden md:inline">Añadir Ejercicio</span>
          </button>
        </div>

        {loading ? (
          <div className="w-full h-40 glass rounded-2xl flex items-center justify-center animate-pulse">
            <FontAwesomeIcon icon={faServer} className="text-muted-foreground text-2xl mr-3 animate-bounce" />
            <span className="text-muted-foreground font-medium">Conectando con la base de datos...</span>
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

      {/* Barra de navegación flotante - Adaptable a Tablet y PC (se vuelve sidebar o se oculta) */}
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
