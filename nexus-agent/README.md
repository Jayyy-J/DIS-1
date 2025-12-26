# Nexus-Agent: El Futuro del Trabajo Tecnológico

## 1. Visión: La Muerte del Currículum Vitae

El CV, un documento estático basado en texto, ha muerto. No refleja la capacidad real de un individuo para resolver problemas complejos ni su compatibilidad cognitiva con un equipo. Es un proxy ineficiente que genera fricción, sesgos y un coste de oportunidad incalculable en la búsqueda de talento.

**Nexus-Agent** es la antítesis del CV. No somos una base de datos de perfiles, sino un sistema nervioso central para la formación de equipos de alto rendimiento. Nuestra tesis es simple: el talento no es un recurso que se busca, sino un consorcio que se crea.

En lugar de confiar en palabras clave, Nexus-Agent opera sobre el **"Genoma Profesional"**: una estructura de datos multidimensional que captura las habilidades técnicas, la capacidad resolutiva, el estilo cognitivo y la reputación verificable de un individuo. Con esta información, nuestra IA no busca candidatos, sino que **diseña y ensambla consorcios de trabajo** a medida para resolver problemas específicos, de forma autónoma y en tiempo real.

Nuestra misión es dominar el mercado del talento tecnológico convirtiéndonos en la plataforma de facto para la creación de "equipos líquidos": consorcios temporales y de élite formados por la IA para ejecutar misiones críticas.

---

## 2. Guía de Inicio Rápido

Para poner en marcha el MVP de Nexus-Agent, sigue estos pasos:

### a. Configuración del Entorno Local

1.  **Clona el repositorio:**
    ```bash
    git clone <URL-del-repositorio>
    cd nexus-agent
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Crea un archivo `.env.local`** en la raíz del proyecto y añade tus credenciales de Supabase y OpenAI:
    ```env
    # Credenciales de Supabase
    NEXT_PUBLIC_SUPABASE_URL=TU_SUPABASE_URL
    SUPABASE_SERVICE_KEY=TU_SUPABASE_SERVICE_ROLE_KEY

    # Credencial de OpenAI
    OPENAI_API_KEY=TU_API_KEY_DE_OPENAI
    ```

### b. Configuración de la Base de Datos en Supabase

1.  **Crea un nuevo proyecto** en [Supabase](https://supabase.com/).
2.  **Ve al "SQL Editor"** en el dashboard de tu proyecto.
3.  **Habilita la extensión `pgvector`**. Ejecuta la siguiente consulta:
    ```sql
    CREATE EXTENSION IF NOT EXISTS vector;
    ```
4.  **Ejecuta el script de `schema.sql`**. Copia el contenido del archivo `schema.sql` que se encuentra en la raíz de este repositorio y pégalo en el editor de SQL de Supabase. Este script creará la tabla `perfiles` y la función `buscar_talento`.

### c. Ejecución del Proyecto

Una vez configurado el entorno y la base de datos, puedes iniciar la aplicación de Next.js:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`. La página de onboarding se encuentra en `http://localhost:3000/onboarding`.

---

## 3. Documentación de la API (Agente Orquestador)

Nexus-Agent expone dos endpoints principales para interactuar con el sistema.

### a. `POST /api/genome-register`

Este endpoint permite registrar el "Genoma Profesional" de un nuevo usuario.

*   **Body (JSON):**
    ```json
    {
      "habilidades_tecnicas": [{"habilidad": "Solidity", "nivel": 9, "años_exp": 5}],
      "capacidad_resolutiva": [{"problema_critico_resuelto": "Optimización de gas en un smart contract", "contexto": "Un protocolo DeFi con altas comisiones", "resultado_cuantificable": "Reducción del 30% en los costes de transacción"}],
      "estilo_cognitivo": ["arquitectura", "análisis_profundo"],
      "disponibilidad_liquida": {"horas_semana": 20, "timezone_offset": -5, "inicio_inmediato": true},
      "reputacion_on_chain": {"proyectos_exitosos": 12, "rating_promedio": 4.9}
    }
    ```

*   **Respuesta Exitosa (201):**
    ```json
    {
      "success": true,
      "data": [
        {
          "id": "uuid-generado",
          "created_at": "timestamp",
          "genoma": { ... },
          "vector_embedding": null
        }
      ]
    }
    ```

### b. `POST /api/generate-consortium`

Este endpoint es el núcleo del sistema. Recibe un requerimiento y devuelve un "Acuerdo de Consorcio" virtual.

*   **Body (JSON):**
    ```json
    {
      "requerimiento": "Necesito un equipo de élite para auditar la seguridad de un nuevo smart contract de lending."
    }
    ```

*   **Respuesta Exitosa (200):**
    ```json
    {
      "acuerdo_de_consorcio": {
        "requerimiento": "Necesito un equipo de élite para auditar la seguridad de un nuevo smart contract de lending.",
        "miembros": [
          {"id": "uuid-perfil-1", "estilo_cognitivo": ["..."], "reputacion": {"..."}},
          {"id": "uuid-perfil-2", "estilo_cognitivo": ["..."], "reputacion": {"..."}},
          {"id": "uuid-perfil-3", "estilo_cognitivo": ["..."], "reputacion": {"..."}}
        ],
        "timestamp": "2024-..."
      }
    }
    ```

---

## 4. Estrategia de Ejecución (Bootstrapping en 4 Semanas)

Este es un plan de acción para lanzar Nexus-Agent y lograr las primeras validaciones de mercado sin inversión externa.

*   **Semana 1: Fundación y Onboarding Cero Fricción.**
    *   **Objetivo:** Finalizar el flujo de onboarding para que sea una experiencia conversacional y guiada por IA.
    *   **Acciones:** Implementar la lógica completa del frontend de `onboarding`, conectar con el endpoint `/api/genome-register` y asegurar que la generación de perfiles sea impecable.
    *   **Métrica Clave:** Tasa de finalización del onboarding > 80%.

*   **Semana 2: El Generador de Consorcios y Red de Confianza.**
    *   **Objetivo:** Conseguir los primeros 50 "Genomas Profesionales" de alta calidad.
    *   **Acciones:** Invitar a nuestra red de contactos directos (desarrolladores senior, arquitectos, auditores de seguridad) a crear su perfil. Construir una interfaz de demo interna para probar el endpoint `/api/generate-consortium`.
    *   **Métrica Clave:** 50 perfiles de élite registrados.

*   **Semana 3: Primeros "Acuerdos de Consorcio" (Simulados).**
    *   **Objetivo:** Validar la calidad de los consorcios generados por la IA.
    *   **Acciones:** Presentar 5 "requerimientos" reales (obtenidos de plataformas de freelancing o de nuestra red) al sistema. Analizar los consorcios propuestos y pedir feedback a expertos sobre la idoneidad de los equipos generados.
    *   **Métrica Clave:** Tasa de aprobación de los consorcios > 90% por parte de los expertos.

*   **Semana 4: Lanzamiento a Beta Privada y Primer Cliente.**
    *   **Objetivo:** Conseguir el primer cliente de pago para un proyecto real.
    *   **Acciones:** Ofrecer el servicio de forma "concierge" a una startup o empresa de nuestra red. Utilizaremos Nexus-Agent para formar el equipo y gestionaremos el proyecto para asegurar el éxito.
    *   **Métrica Clave:** 1 proyecto facturado.
