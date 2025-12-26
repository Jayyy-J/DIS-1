import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { openai } from '@ai-sdk/openai';
import { embed } from 'ai';

const CONSORTIUM_SIZE = 3;
const MATCH_THRESHOLD = 0.75; // Umbral de similitud mínimo

// Definir una interfaz para el perfil que se recibe de la base de datos
interface Perfil {
  id: string;
  genoma: {
    disponibilidad_liquida: {
      inicio_inmediato: boolean;
      horas_semana: number;
    };
    estilo_cognitivo: string[];
    reputacion_on_chain: Record<string, unknown>;
  };
  similarity: number;
}

export async function POST(req: Request) {
  try {
    // Mover la inicialización del cliente de Supabase dentro de la función
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { requerimiento } = await req.json();

    if (!requerimiento) {
      return NextResponse.json({ error: 'El requerimiento es obligatorio.' }, { status: 400 });
    }

    // 1. Generar el embedding del requerimiento
    const { embedding } = await embed({
      model: openai.embedding('text-embedding-3-small'),
      value: requerimiento,
    });

    // 2. Llamar a la función RPC de Supabase para buscar talento
    const { data: perfiles, error } = await supabase.rpc('buscar_talento', {
      query_embedding: embedding,
      match_threshold: MATCH_THRESHOLD,
    });

    if (error) {
      console.error('Error al buscar talento en Supabase:', error);
      return NextResponse.json({ error: 'Error al buscar talento.', details: error.message }, { status: 500 });
    }

    // 3. Filtrar y seleccionar el consorcio
    const consorcio = (perfiles as Perfil[])
      .filter((p: Perfil) => p.genoma.disponibilidad_liquida.inicio_inmediato && p.genoma.disponibilidad_liquida.horas_semana > 0)
      .slice(0, CONSORTIUM_SIZE);

    if (consorcio.length < CONSORTIUM_SIZE) {
        return NextResponse.json({
            message: 'No se encontraron suficientes perfiles disponibles para formar un consorcio.',
            consorcio_parcial: consorcio
        }, { status: 200 });
    }

    // 4. Crear el "Acuerdo de Consorcio" virtual
    const acuerdo = {
      requerimiento,
      miembros: consorcio.map((p: Perfil) => ({
        id: p.id,
        estilo_cognitivo: p.genoma.estilo_cognitivo,
        reputacion: p.genoma.reputacion_on_chain,
      })),
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json({ acuerdo_de_consorcio: acuerdo }, { status: 200 });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
    console.error('Error en el endpoint:', error);
    return NextResponse.json({ error: 'Ocurrió un error inesperado.', details: errorMessage }, { status: 500 });
  }
}
