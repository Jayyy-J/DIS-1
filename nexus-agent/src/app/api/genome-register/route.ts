import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { openai } from '@ai-sdk/openai';
import { embed } from 'ai';

// Definir interfaces para la estructura del Genoma
interface HabilidadTecnica {
  habilidad: string;
  nivel: number;
  años_exp: number;
}

interface CapacidadResolutiva {
  problema_critico_resuelto: string;
  contexto: string;
  resultado_cuantificable: string;
}

interface Genoma {
  habilidades_tecnicas: HabilidadTecnica[];
  capacidad_resolutiva: CapacidadResolutiva[];
  // Añadir el resto de los campos si se van a usar en este endpoint
}


export async function POST(req: Request) {
  try {
    // Mover la inicialización del cliente de Supabase dentro de la función
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey = process.env.SUPABASE_SERVICE_KEY!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const genoma: Genoma = await req.json();

    // 1. Preparar el texto para el embedding
    const textoParaEmbedding = [
      ...genoma.habilidades_tecnicas.map((h) => `${h.habilidad} (Nivel: ${h.nivel}, Años: ${h.años_exp})`),
      ...genoma.capacidad_resolutiva.map((c) => `${c.problema_critico_resuelto}: ${c.contexto} -> ${c.resultado_cuantificable}`)
    ].join('\n');

    // 2. Generar el embedding con OpenAI
    const { embedding } = await embed({
      model: openai.embedding('text-embedding-3-small'),
      value: textoParaEmbedding,
    });

    // 3. Guardar el genoma y el embedding en Supabase
    const { data, error } = await supabase
      .from('perfiles')
      .insert([
        { genoma: genoma as unknown as Record<string, unknown>, vector_embedding: embedding },
      ])
      .select();

    if (error) {
      console.error('Error al guardar en Supabase:', error);
      return NextResponse.json({ error: 'Error al guardar el perfil.', details: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, data }, { status: 201 });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
    console.error('Error en el endpoint:', error);
    return NextResponse.json({ error: 'Ocurrió un error inesperado.', details: errorMessage }, { status: 500 });
  }
}
