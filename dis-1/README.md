# DIS-1 (Sistema Inmune Digital)

DIS-1 es una solución de ciberseguridad de próxima generación diseñada específicamente para las Pequeñas y Medianas Empresas (PYMES). A diferencia de las soluciones tradicionales que dependen de la nube y de firmas de virus, DIS-1 opera en el borde (Edge AI), garantizando la privacidad de los datos y un rendimiento excepcional.

## ¿Por Qué DIS-1 es Diferente?

*   **Privacidad por Diseño (Privacy-First):** Todos los datos se procesan localmente en sus equipos. Ninguna información sensible sale de su red, garantizando el cumplimiento de normativas como GDPR.
*   **Bajo Costo y Alto Rendimiento:** Escrito en Rust, DIS-1 es extremadamente liviano. Consume menos del 2% de CPU y 50MB de RAM en reposo, por lo que no ralentizará sus sistemas.
*   **Inteligencia Artificial Local (Edge AI):** DIS-1 utiliza un motor de IA no supervisado que aprende el comportamiento "normal" de su oficina. En lugar de buscar amenazas conocidas, detecta anomalías y comportamientos sospechosos en tiempo real.

---

## Arquitectura Técnica

El núcleo de DIS-1 se compone de tres módulos asíncronos que operan en paralelo, comunicándose de forma segura a través de canales de memoria.

```
+------------------+      +------------------+
| Monitor Procesos | ---> | Motor de         |
| (The Watcher)    |      | Inteligencia     |
+------------------+      | (The Brain)      |      +-----------------+
                        |                  | ---> | Webhook Trigger |
+------------------+      |                  |      | (n8n, etc.)     |
| Analizador de Red| ---> |                  |      +-----------------+
| (The Sniffer)    |      +------------------+
+------------------+
```

1.  **The Watcher (Monitor de Procesos):** Vigila continuamente los procesos del sistema, detectando ejecuciones fugaces y comportamientos anómalos en la CPU y la memoria.
2.  **The Sniffer (Analizador de Red):** Captura metadatos de la red local. No inspecciona el contenido de los paquetes, sino los patrones de conexión (a dónde se conectan sus equipos y con qué frecuencia).
3.  **The Brain (Motor de Inteligencia):** Recibe los datos de los otros dos módulos y los procesa con un algoritmo de *Isolation Forest*. Durante las primeras 24-48 horas, aprende el "baseline" de la normalidad. Después, entra en modo protección y puntúa cada evento. Si un evento supera un umbral de riesgo (0.85), se considera una amenaza.

---

## Guía de Instalación y Compilación

Para compilar DIS-1, necesitará tener instalado el toolchain de Rust y las dependencias de `pcap`.

### Prerrequisitos (Ejemplo en Debian/Ubuntu)

```bash
# Instalar el compilador de Rust y herramientas asociadas
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env

# Instalar las librerías de desarrollo para captura de paquetes
sudo apt-get update
sudo apt-get install -y libpcap-dev build-essential
```

### Compilación para Producción (Binario Estático)

Para facilitar el despliegue, recomendamos compilar DIS-1 como un binario estático usando `musl`.

```bash
# Añadir el target de compilación para musl
rustup target add x86_64-unknown-linux-musl

# Compilar el proyecto en modo release
# El --target es crucial para crear un binario portable
cargo build --release --target x86_64-unknown-linux-musl
```

El binario ejecutable se encontrará en `target/x86_64-unknown-linux-musl/release/dis-1`. Puede copiar este único archivo a cualquier servidor Linux compatible y ejecutarlo.

---

## Manual de Operación

### Ejecución

Para ejecutar DIS-1, necesitará permisos de superusuario para que el módulo `Sniffer` pueda acceder a la tarjeta de red.

```bash
sudo ./dis-1
```

Verá en la consola mensajes de inicialización y, posteriormente, notificaciones cuando se detecten anomalías.

### Interpretando el Log

*   `Initializing DIS-1...`: El sistema está arrancando.
*   `Watcher, Sniffer, and Brain modules are running.`: Los tres módulos están operativos.
*   `Brain is in Learning Mode...`: El motor de IA está aprendiendo el comportamiento normal. No se enviarán alertas durante este periodo.
*   `Model training complete. Brain is now in Protection Mode.`: El aprendizaje ha finalizado. El sistema está protegiendo activamente.
*   `Anomaly detected! Score: X.XX`: Se ha detectado un evento sospechoso con una puntuación de riesgo alta.
*   `High-risk anomaly detected! Sending webhook...`: Se está enviando la alerta al sistema configurado.

### Conectar el Webhook con n8n

1.  **Obtener la URL del Webhook:** En su instancia de n8n, cree un nuevo workflow y añada un nodo "Webhook". Copie la URL de producción (Production URL).

2.  **Configurar DIS-1:** Abra el archivo `src/main.rs` y reemplace la URL en la constante `WEBHOOK_URL`:

    ```rust
    // en src/main.rs
    const WEBHOOK_URL: &str = "https://your-n8n-instance.com/webhook/your-id";
    ```

3.  **Vuelva a compilar DIS-1** con los pasos de la sección anterior para aplicar los cambios.

4.  **Recibir Alertas:** Cuando DIS-1 detecte una amenaza, enviará un `POST` con un JSON a su webhook de n8n. El formato del JSON será el siguiente:

    ```json
    {
      "timestamp": "2023-10-27T10:00:00Z",
      "equipo_id": "dis-1-test-device",
      "tipo_anomalia": "HighRiskActivity",
      "puntuacion_riesgo": 0.92,
      "detalles_tecnicos": {
        "features": [2.0, 443.0, 1234.0, 0.0, 0.0]
      }
    }
    ```

A partir de este punto, puede usar n8n para enviar notificaciones a Slack, crear tickets en Jira, o cualquier otra automatización que necesite.
