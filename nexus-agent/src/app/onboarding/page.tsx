"use client";

import { useState } from 'react';

// Importar los componentes de Shadcn/UI
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

// Definir el tipo para el Genoma Profesional
type GenomaProfesional = {
  habilidades_tecnicas: { habilidad: string; nivel: number; años_exp: number }[];
  capacidad_resolutiva: { problema_critico_resuelto: string; contexto: string; resultado_cuantificable: string }[];
  estilo_cognitivo: string[];
  disponibilidad_liquida: { horas_semana: number; timezone_offset: number; inicio_inmediato: boolean };
  reputacion_on_chain: { proyectos_exitosos: number; rating_promedio: number };
};

const initialState: GenomaProfesional = {
  habilidades_tecnicas: [{ habilidad: '', nivel: 5, años_exp: 1 }],
  capacidad_resolutiva: [{ problema_critico_resuelto: '', contexto: '', resultado_cuantificable: '' }],
  estilo_cognitivo: [],
  disponibilidad_liquida: { horas_semana: 40, timezone_offset: 0, inicio_inmediato: false },
  reputacion_on_chain: { proyectos_exitosos: 0, rating_promedio: 0 },
};

export default function OnboardingPage() {
  const [genoma, setGenoma] = useState<GenomaProfesional>(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch('/api/genome-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(genoma),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || 'Algo salió mal.');
      }

      setSuccess(true);
      setGenoma(initialState); // Resetear el formulario
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-black text-white">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Crea tu Genoma Profesional</CardTitle>
            <CardDescription>
              Describe tus capacidades para que la IA pueda construir consorcios de élite.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Sección de Habilidades (Simplificado a una para el MVP) */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Habilidad Técnica Principal</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="habilidad">Habilidad</Label>
                    <Input id="habilidad" value={genoma.habilidades_tecnicas[0].habilidad} onChange={e => setGenoma(g => ({...g, habilidades_tecnicas: [{...g.habilidades_tecnicas[0], habilidad: e.target.value}]}))} placeholder="Solidity" required />
                  </div>
                  <div>
                    <Label htmlFor="nivel">Nivel (1-10)</Label>
                    <Input id="nivel" type="number" value={genoma.habilidades_tecnicas[0].nivel} onChange={e => setGenoma(g => ({...g, habilidades_tecnicas: [{...g.habilidades_tecnicas[0], nivel: parseInt(e.target.value, 10)}]}))} required />
                  </div>
                  <div>
                    <Label htmlFor="años_exp">Años Exp.</Label>
                    <Input id="años_exp" type="number" value={genoma.habilidades_tecnicas[0].años_exp} onChange={e => setGenoma(g => ({...g, habilidades_tecnicas: [{...g.habilidades_tecnicas[0], años_exp: parseInt(e.target.value, 10)}]}))} required />
                  </div>
                </div>
              </div>

              {/* Capacidad Resolutiva */}
               <div className="space-y-2">
                <h3 className="text-lg font-semibold">Capacidad Resolutiva</h3>
                <Textarea value={genoma.capacidad_resolutiva[0].problema_critico_resuelto} onChange={e => setGenoma(g => ({...g, capacidad_resolutiva: [{...g.capacidad_resolutiva[0], problema_critico_resuelto: e.target.value}]}))} placeholder="Problema crítico resuelto..." required />
                <Textarea value={genoma.capacidad_resolutiva[0].contexto} onChange={e => setGenoma(g => ({...g, capacidad_resolutiva: [{...g.capacidad_resolutiva[0], contexto: e.target.value}]}))} placeholder="Contexto del problema..." required />
                <Textarea value={genoma.capacidad_resolutiva[0].resultado_cuantificable} onChange={e => setGenoma(g => ({...g, capacidad_resolutiva: [{...g.capacidad_resolutiva[0], resultado_cuantificable: e.target.value}]}))} placeholder="Resultado cuantificable..." required />
              </div>

              {/* Estilo Cognitivo */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Estilo Cognitivo</h3>
                 <Select onValueChange={v => setGenoma(g => ({...g, estilo_cognitivo: [v]}))}>
                  <SelectTrigger><SelectValue placeholder="Selecciona tu estilo principal" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="análisis_profundo">Análisis Profundo</SelectItem>
                    <SelectItem value="ejecución_rápida">Ejecución Rápida</SelectItem>
                    <SelectItem value="arquitectura">Arquitectura</SelectItem>
                    <SelectItem value="liderazgo_técnico">Liderazgo Técnico</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Disponibilidad Líquida */}
              <div className="space-y-4">
                 <h3 className="text-lg font-semibold">Disponibilidad</h3>
                <div className="flex items-center justify-between">
                    <Label htmlFor="horas_semana">Horas/Semana</Label>
                    <Input id="horas_semana" className="w-24" type="number" value={genoma.disponibilidad_liquida.horas_semana} onChange={e => setGenoma(g => ({...g, disponibilidad_liquida: {...g.disponibilidad_liquida, horas_semana: parseInt(e.target.value, 10)}}))} />
                </div>
                 <div className="flex items-center justify-between">
                   <Label htmlFor="inicio_inmediato">Inicio Inmediato</Label>
                   <Switch id="inicio_inmediato" checked={genoma.disponibilidad_liquida.inicio_inmediato} onCheckedChange={c => setGenoma(g => ({...g, disponibilidad_liquida: {...g.disponibilidad_liquida, inicio_inmediato: c}}))} />
                 </div>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Guardando Genoma...' : 'Crear Genoma Profesional'}
              </Button>
            </form>

            {success && <p className="mt-4 text-green-500">¡Genoma Profesional guardado con éxito!</p>}
            {error && <p className="mt-4 text-red-500">Error: {error}</p>}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
