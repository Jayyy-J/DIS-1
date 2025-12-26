-- Habilitar la extensión pgvector para el manejo de embeddings
CREATE EXTENSION IF NOT EXISTS vector;

-- Crear la tabla para almacenar el "Genoma Profesional"
CREATE TABLE perfiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,

    -- El Genoma Profesional como un único campo JSONB
    genoma JSONB NOT NULL,

    -- El vector embedding para búsquedas de similitud
    vector_embedding VECTOR(1536)
);

-- Crear la función de búsqueda de talento por similitud de coseno
CREATE OR REPLACE FUNCTION buscar_talento(
    query_embedding VECTOR(1536),
    match_threshold FLOAT
)
RETURNS TABLE (
    id UUID,
    genoma JSONB,
    similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
    RETURN QUERY
    SELECT
        p.id,
        p.genoma,
        1 - (p.vector_embedding <=> query_embedding) AS similarity
    FROM
        perfiles p
    WHERE
        1 - (p.vector_embedding <=> query_embedding) > match_threshold
    ORDER BY
        similarity DESC;
END;
$$;

-- Añadir un índice para acelerar las búsquedas de similitud
CREATE INDEX ON perfiles USING ivfflat (vector_embedding vector_cosine_ops) WITH (lists = 100);
