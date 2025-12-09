# Guía Completa del Ciclo de Vida del Desarrollo de Software (SDLC)

> **Documento de Referencia Profesional**  
> Fecha de creación: Diciembre 2024  
> Última actualización: $(date)

---

## 📋 Índice

1. [Introducción](#introducción)
2. [Etapas del SDLC](#etapas-del-sdlc)
   - [1. Análisis y Recopilación de Requisitos](#1-análisis-y-recopilación-de-requisitos)
   - [2. Planificación](#2-planificación)
   - [3. Diseño y Prototipado](#3-diseño-y-prototipado)
   - [4. Arquitectura de Microservicios](#4-arquitectura-de-microservicios)
   - [5. Desarrollo](#5-desarrollo)
   - [6. Testing / Pruebas](#6-testing--pruebas)
   - [7. Despliegue (Deployment)](#7-despliegue-deployment)
   - [8. Integración DevOps](#8-integración-devops)
   - [9. Mantenimiento](#9-mantenimiento)
   - [10. Observabilidad y AIOps](#10-observabilidad-y-aiops)
   - [11. Seguridad y Cumplimiento](#11-seguridad-y-cumplimiento)
3. [Matriz de Herramientas por Etapa](#matriz-de-herramientas-por-etapa)
4. [Referencias](#referencias)

---

## Introducción

El **Software Development Life Cycle (SDLC)** es un proceso estructurado que guía el desarrollo de software de alta calidad. Comprende múltiples fases, cada una con objetivos específicos y entregables que aseguran el desarrollo y despliegue eficiente de aplicaciones.

Este documento proporciona una guía detallada de cada etapa del SDLC, incluyendo:
- **Input**: Insumos necesarios para iniciar la etapa
- **Output**: Entregables producidos al finalizar la etapa
- **Subtareas**: Actividades específicas a realizar
- **Herramientas Recomendadas**: Especialmente herramientas de Google y opciones gratuitas

---

## Etapas del SDLC

---

### 1. Análisis y Recopilación de Requisitos

> *"La fase primaria del SDLC que afecta directamente todas las demás etapas"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Necesidades del negocio | Objetivos estratégicos y problemas a resolver |
| Feedback de stakeholders | Entrevistas, encuestas, sesiones de descubrimiento |
| Documentación existente | Procesos actuales, sistemas legados, documentación técnica |
| Análisis de mercado | Tendencias, competencia, oportunidades |
| Limitaciones técnicas | Restricciones de infraestructura, presupuesto, tiempo |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Documento de Requisitos (SRS) | Especificación detallada de requisitos de software |
| User Stories | Historias de usuario con criterios de aceptación |
| Casos de uso | Diagramas y descripciones de flujos de usuario |
| Requisitos funcionales | Lista priorizada de funcionalidades |
| Requisitos no funcionales | Rendimiento, seguridad, escalabilidad, usabilidad |
| Matriz de trazabilidad | Mapeo de requisitos a funcionalidades |

#### ✅ Subtareas
1. **Recopilación de información**
   - Realizar entrevistas con stakeholders
   - Conducir sesiones de brainstorming
   - Analizar sistemas existentes
   - Revisar documentación de procesos actuales

2. **Análisis de datos**
   - Clasificar requisitos por prioridad
   - Identificar dependencias entre requisitos
   - Detectar conflictos o ambigüedades
   - Predecir tendencias y necesidades futuras

3. **Documentación**
   - Redactar especificaciones técnicas
   - Crear user stories con formato estándar
   - Definir criterios de aceptación
   - Establecer matriz de trazabilidad

4. **Validación**
   - Revisar requisitos con stakeholders
   - Confirmar viabilidad técnica
   - Obtener aprobación formal

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Docs** | Google | Colaboración en tiempo real para documentación | ✅ Gratuito |
| **Google Forms** | Google | Encuestas para recopilación de requisitos | ✅ Gratuito |
| **Google Meet** | Google | Videoconferencias para entrevistas | ✅ Gratuito (60 min) |
| **Gemini AI** | Google | Generación de user stories y análisis de requisitos | ✅ Gratuito (límites) |
| **Notion** | Terceros | Gestión de documentación y requisitos | ✅ Gratuito (básico) |
| **Trello** | Terceros | Organización visual de requisitos | ✅ Gratuito |
| **Miro** | Terceros | Pizarra colaborativa para brainstorming | ✅ Gratuito (límites) |
| **ChatGPT/OpenAI** | AI | Generación de user stories y especificaciones | ✅ Gratuito (límites) |
| **IBM Watson** | AI | Análisis NLP de feedback no estructurado | 💰 Pago |

---

### 2. Planificación

> *"Preparación integral del proyecto antes de iniciar el desarrollo"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Documento de requisitos | SRS aprobado y user stories |
| Recursos disponibles | Equipo, presupuesto, infraestructura |
| Restricciones | Tiempo, tecnología, regulaciones |
| Datos históricos | Proyectos similares anteriores |
| Calendario organizacional | Fechas clave, releases, eventos |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Plan de proyecto | Cronograma detallado con hitos |
| WBS (Work Breakdown Structure) | Desglose jerárquico de tareas |
| Estimación de esfuerzo | Story points, horas, sprints |
| Plan de recursos | Asignación de personal y herramientas |
| Roadmap del producto | Visión a largo plazo del desarrollo |
| Plan de riesgos | Identificación y mitigación de riesgos |
| Definición de KPIs | Métricas de éxito del proyecto |

#### ✅ Subtareas
1. **Definición del alcance**
   - Establecer límites del proyecto
   - Definir MVP (Minimum Viable Product)
   - Identificar fases de desarrollo

2. **Estimación y cronograma**
   - Estimar esfuerzo por funcionalidad
   - Crear timeline con dependencias
   - Definir sprints y milestones
   - Establecer buffer para contingencias

3. **Asignación de recursos**
   - Mapear habilidades del equipo
   - Asignar roles y responsabilidades
   - Planificar capacitación necesaria
   - Definir herramientas y entornos

4. **Gestión de riesgos**
   - Identificar riesgos potenciales
   - Evaluar probabilidad e impacto
   - Definir estrategias de mitigación
   - Crear plan de contingencia

5. **Comunicación**
   - Establecer canales de comunicación
   - Definir frecuencia de reuniones
   - Crear plantillas de reportes

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Sheets** | Google | Cronogramas, estimaciones, tracking | ✅ Gratuito |
| **Google Calendar** | Google | Planificación de eventos y milestones | ✅ Gratuito |
| **Google Chat/Spaces** | Google | Comunicación del equipo | ✅ Gratuito |
| **Gemini AI** | Google | Análisis predictivo y planificación | ✅ Gratuito (límites) |
| **Jira** | Atlassian | Gestión ágil de proyectos | ✅ Gratuito (10 usuarios) |
| **Trello** | Atlassian | Kanban visual para planificación | ✅ Gratuito |
| **Asana** | Terceros | Gestión de proyectos y tareas | ✅ Gratuito (básico) |
| **ClickUp** | Terceros | Todo-en-uno para gestión de proyectos | ✅ Gratuito (límites) |
| **Monday.com** | Terceros | Planificación visual de proyectos | 💰 Pago |
| **Microsoft Project AI** | Microsoft | Forecasting y optimización de recursos | 💰 Pago |

---

### 3. Diseño y Prototipado

> *"Creación del blueprint detallado del software basado en los requisitos"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Documento de requisitos | Especificaciones funcionales aprobadas |
| User stories | Historias de usuario priorizadas |
| Guías de estilo | Brand guidelines, design system existente |
| Restricciones técnicas | Stack tecnológico, plataformas objetivo |
| Benchmarks | Referencias de UX/UI de competidores |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Wireframes | Esqueletos de baja fidelidad de interfaces |
| Mockups | Diseños de alta fidelidad |
| Prototipos interactivos | Demos navegables para validación |
| Arquitectura de software | Diagramas de componentes y capas |
| Diseño de base de datos | ERD, esquemas, modelos de datos |
| Documentación técnica | Especificaciones de diseño |
| Design System | Componentes reutilizables, tokens |
| Flujos de usuario | User journey maps |

#### ✅ Subtareas
1. **Diseño UX (Experiencia de Usuario)**
   - Crear user journey maps
   - Definir information architecture
   - Diseñar wireframes de baja fidelidad
   - Realizar pruebas de usabilidad tempranas

2. **Diseño UI (Interfaz de Usuario)**
   - Crear mockups de alta fidelidad
   - Definir design tokens (colores, tipografía, espaciado)
   - Desarrollar componentes del design system
   - Diseñar estados y animaciones

3. **Prototipado**
   - Crear prototipos interactivos
   - Definir micro-interacciones
   - Preparar demos para stakeholders
   - Iterar basado en feedback

4. **Arquitectura técnica**
   - Definir patrones arquitectónicos
   - Diseñar estructura de componentes
   - Crear diagramas de secuencia
   - Diseñar modelo de datos
   - Definir APIs y contratos

5. **Validación**
   - Revisar con stakeholders
   - Realizar pruebas de usabilidad
   - Validar viabilidad técnica
   - Aprobar diseños finales

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Slides** | Google | Presentación de diseños y prototipos | ✅ Gratuito |
| **Google Drawings** | Google | Diagramas básicos de arquitectura | ✅ Gratuito |
| **Figma** | Diseño | UI/UX design, prototipos, componentes | ✅ Gratuito (3 proyectos) |
| **Canva** | Diseño | Diseño rápido de mockups | ✅ Gratuito (básico) |
| **Lucidchart** | Diagramas | ERDs, flowcharts, arquitectura | ✅ Gratuito (límites) |
| **Draw.io (diagrams.net)** | Diagramas | Diagramas técnicos gratuitos | ✅ Gratuito |
| **Excalidraw** | Diagramas | Diagramas estilo hand-drawn | ✅ Gratuito |
| **Mermaid** | Diagramas | Diagramas como código | ✅ Gratuito |
| **Penpot** | Diseño | Alternativa open source a Figma | ✅ Gratuito |
| **Uizard** | AI | Generación de UI desde wireframes | 💰 Pago |
| **Galileo AI** | AI | Generación de diseños desde texto | 💰 Pago |

---

### 4. Arquitectura de Microservicios

> *"Diseño modular para aplicaciones escalables y resilientes"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Arquitectura de alto nivel | Visión general del sistema |
| Requisitos de escalabilidad | Carga esperada, picos, crecimiento |
| Dominio del negocio | Bounded contexts, agregados |
| Requisitos de disponibilidad | SLAs, tolerancia a fallos |
| Integraciones existentes | APIs externas, sistemas legados |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Domain-Driven Design (DDD) | Mapeo de dominios y bounded contexts |
| Diseño de servicios | Definición de cada microservicio |
| Contratos de API | OpenAPI/Swagger specifications |
| Service mesh config | Configuración de Istio/Linkerd |
| Estrategia de despliegue | Canary, blue-green, rolling |
| Data contracts | Esquemas de eventos y mensajes |
| Documentación de arquitectura | ADRs (Architecture Decision Records) |

#### ✅ Subtareas
1. **Análisis de dominio**
   - Identificar bounded contexts
   - Mapear agregados y entidades
   - Definir relaciones entre dominios
   - Establecer lenguaje ubicuo (ubiquitous language)

2. **Diseño de servicios**
   - Definir responsabilidades de cada servicio
   - Establecer límites de servicio
   - Diseñar granularidad óptima
   - Identificar dependencias

3. **Diseño de APIs**
   - Definir contratos REST/gRPC
   - Diseñar versionado de APIs
   - Establecer patrones de error
   - Documentar endpoints

4. **Infraestructura**
   - Configurar service mesh
   - Definir políticas de routing
   - Establecer circuit breakers
   - Planificar load balancing

5. **Estrategia de datos**
   - Definir base de datos por servicio
   - Diseñar eventos de dominio
   - Establecer patrones de consistencia
   - Planificar migraciones

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Kubernetes Engine (GKE)** | Google Cloud | Orquestación de contenedores | 💰 Pago (free tier) |
| **Google Cloud Run** | Google Cloud | Contenedores serverless | ✅ Gratuito (límites) |
| **Anthos Service Mesh** | Google Cloud | Service mesh gestionado | 💰 Pago |
| **Istio** | Open Source | Service mesh para Kubernetes | ✅ Gratuito |
| **Kubernetes** | Open Source | Orquestación de contenedores | ✅ Gratuito |
| **Docker** | Contenedores | Containerización de servicios | ✅ Gratuito |
| **Kong** | API Gateway | Gateway de APIs con plugins AI | ✅ Gratuito (OSS) |
| **Traefik** | API Gateway | Reverse proxy y load balancer | ✅ Gratuito |
| **Swagger/OpenAPI** | Documentación | Especificación de APIs | ✅ Gratuito |
| **AsyncAPI** | Documentación | Especificación para event-driven | ✅ Gratuito |

---

### 5. Desarrollo

> *"Transformación del diseño en una aplicación funcional"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Diseño técnico | Arquitectura y especificaciones |
| User stories aprobadas | Historias con criterios de aceptación |
| Design system | Componentes y guías de estilo |
| Ambiente de desarrollo | Entorno configurado y herramientas |
| Estándares de código | Guidelines, linters, formatters |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Código fuente | Implementación funcional |
| Unit tests | Pruebas unitarias |
| Documentación de código | Comentarios, JSDoc, docstrings |
| APIs implementadas | Endpoints funcionales |
| CI/CD pipelines | Integración y despliegue automatizado |
| Commits y PRs | Historial de cambios revisados |
| Release notes | Documentación de cambios |

#### ✅ Subtareas
1. **Configuración del entorno**
   - Setup de repositorios
   - Configuración de linters y formatters
   - Setup de pre-commit hooks
   - Configuración de CI/CD

2. **Implementación**
   - Desarrollo de funcionalidades
   - Creación de componentes reutilizables
   - Implementación de APIs
   - Integración con servicios externos

3. **Calidad de código**
   - Escribir unit tests
   - Realizar code reviews
   - Refactorizar código
   - Aplicar best practices

4. **Documentación**
   - Documentar funciones y clases
   - Actualizar README
   - Crear guías de contribución
   - Escribir changelogs

5. **Integración continua**
   - Automatizar builds
   - Configurar análisis estático
   - Setup de cobertura de tests
   - Automatizar releases

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Source Repositories** | Google Cloud | Repositorios Git privados | ✅ Gratuito (5 usuarios) |
| **Google Cloud Build** | Google Cloud | CI/CD serverless | ✅ Gratuito (120 min/día) |
| **Firebase** | Google | Backend as a Service | ✅ Gratuito (límites) |
| **Gemini Code Assist** | Google | AI pair programming | ✅ Gratuito (límites) |
| **Android Studio** | Google | IDE para Android | ✅ Gratuito |
| **GitHub** | Microsoft | Repositorios y colaboración | ✅ Gratuito |
| **GitHub Copilot** | Microsoft/AI | Asistente de código AI | 💰 Pago |
| **VS Code** | Microsoft | Editor de código | ✅ Gratuito |
| **GitLab** | Terceros | DevOps platform completa | ✅ Gratuito (límites) |
| **Tabnine** | AI | Code completion AI | ✅ Gratuito (básico) |
| **ESLint/Prettier** | Open Source | Linting y formatting | ✅ Gratuito |
| **SonarQube** | Análisis | Análisis de calidad de código | ✅ Gratuito (Community) |
| **Husky** | Open Source | Git hooks | ✅ Gratuito |

---

### 6. Testing / Pruebas

> *"Garantizar operaciones de software impecables antes de llegar a usuarios finales"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Código desarrollado | Features implementadas |
| Criterios de aceptación | Requisitos verificables |
| Plan de pruebas | Estrategia de testing definida |
| Dados de prueba | Datasets para testing |
| Ambiente de testing | Entorno aislado configurado |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Test cases | Casos de prueba documentados |
| Test reports | Resultados de ejecución |
| Bug reports | Defectos identificados y documentados |
| Coverage reports | Cobertura de código por tests |
| Performance reports | Resultados de pruebas de carga |
| Sign-off de QA | Aprobación para release |

#### ✅ Subtareas
1. **Unit Testing**
   - Escribir tests unitarios
   - Verificar edge cases
   - Alcanzar cobertura objetivo
   - Automatizar ejecución

2. **Integration Testing**
   - Probar integración entre módulos
   - Verificar contratos de API
   - Testear flujos end-to-end
   - Validar integraciones externas

3. **UI/Visual Testing**
   - Ejecutar pruebas de regresión visual
   - Verificar responsiveness
   - Probar cross-browser
   - Validar accesibilidad

4. **Performance Testing**
   - Ejecutar load tests
   - Realizar stress tests
   - Medir tiempos de respuesta
   - Identificar bottlenecks

5. **Security Testing**
   - Escanear vulnerabilidades
   - Ejecutar penetration tests
   - Validar autenticación/autorización
   - Verificar protección de datos

6. **User Acceptance Testing (UAT)**
   - Ejecutar con usuarios reales
   - Validar criterios de aceptación
   - Recopilar feedback
   - Obtener sign-off

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Firebase Test Lab** | Google | Testing de apps móviles en dispositivos reales | ✅ Gratuito (10 tests/día) |
| **Google Cloud Test** | Google | Infraestructura para testing | 💰 Pago |
| **Lighthouse** | Google | Auditoría de performance web | ✅ Gratuito |
| **PageSpeed Insights** | Google | Análisis de rendimiento web | ✅ Gratuito |
| **Jest** | Open Source | Framework de testing JavaScript | ✅ Gratuito |
| **Playwright** | Microsoft | Testing end-to-end | ✅ Gratuito |
| **Cypress** | Open Source | Testing e2e moderno | ✅ Gratuito (básico) |
| **Selenium** | Open Source | Automatización de browser | ✅ Gratuito |
| **JMeter** | Apache | Testing de performance | ✅ Gratuito |
| **k6** | Grafana | Load testing moderno | ✅ Gratuito (OSS) |
| **Locust** | Open Source | Load testing en Python | ✅ Gratuito |
| **Testim** | AI | Testing automatizado con AI | 💰 Pago |
| **Applitools** | AI | Visual testing con AI | 💰 Pago |
| **OWASP ZAP** | Open Source | Security testing | ✅ Gratuito |

---

### 7. Despliegue (Deployment)

> *"Liberación del software testeado y optimizado a usuarios finales"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Release candidate | Build aprobado por QA |
| Release notes | Documentación de cambios |
| Configuración de entorno | Variables, secrets, configs |
| Runbooks | Procedimientos de despliegue |
| Rollback plan | Plan de contingencia |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Aplicación desplegada | Software en producción |
| Deployment logs | Registros del proceso |
| Health checks | Verificación post-despliegue |
| Monitoring activo | Alertas y dashboards configurados |
| Comunicación de release | Notificación a stakeholders |

#### ✅ Subtareas
1. **Preparación**
   - Verificar build artifacts
   - Revisar configuraciones
   - Validar dependencias
   - Comunicar ventana de despliegue

2. **Ejecución del despliegue**
   - Ejecutar pipeline de CD
   - Aplicar migraciones de base de datos
   - Actualizar configuraciones
   - Invalidar caches si es necesario

3. **Verificación**
   - Ejecutar smoke tests
   - Verificar health endpoints
   - Validar métricas críticas
   - Confirmar funcionalidad principal

4. **Monitoreo post-despliegue**
   - Observar métricas de aplicación
   - Monitorear logs de errores
   - Rastrear performance
   - Estar preparado para rollback

5. **Documentación**
   - Registrar detalles del despliegue
   - Actualizar changelog público
   - Notificar a stakeholders
   - Cerrar tickets relacionados

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Deploy** | Google Cloud | CD para GKE | 💰 Pago |
| **Google Cloud Run** | Google Cloud | Despliegue serverless | ✅ Gratuito (límites) |
| **Google App Engine** | Google Cloud | PaaS para aplicaciones | ✅ Gratuito (límites) |
| **Firebase Hosting** | Google | Hosting de aplicaciones web | ✅ Gratuito (límites) |
| **Google Kubernetes Engine** | Google Cloud | Orquestación de containers | 💰 Pago (free tier) |
| **GitHub Actions** | Microsoft | CI/CD integrado | ✅ Gratuito (2000 min/mes) |
| **GitLab CI/CD** | Terceros | CI/CD completo | ✅ Gratuito (400 min/mes) |
| **Jenkins** | Open Source | Automatización de CI/CD | ✅ Gratuito |
| **Harness** | AI | CD con inteligencia artificial | 💰 Pago |
| **ArgoCD** | Open Source | GitOps para Kubernetes | ✅ Gratuito |
| **Netlify** | Terceros | Hosting y CD para frontend | ✅ Gratuito (límites) |
| **Vercel** | Terceros | Despliegue de Next.js/React | ✅ Gratuito (límites) |
| **Render** | Terceros | PaaS moderno | ✅ Gratuito (límites) |

---

### 8. Integración DevOps

> *"Sinergia entre desarrollo y operaciones para entrega continua"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Código fuente | Repositorios de la aplicación |
| Infrastructure as Code | Terraform, Pulumi, CloudFormation |
| Configuración de pipelines | CI/CD definiciones |
| Políticas de seguridad | Estándares y compliance |
| Métricas objetivo | SLOs, SLAs definidos |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Pipelines automatizados | CI/CD funcionando |
| Infraestructura versionada | IaC en repositorios |
| Ambientes sincronizados | Dev = Staging = Prod |
| Dashboards operacionales | Visibilidad del sistema |
| Runbooks automatizados | Procedimientos codificados |
| Alertas configuradas | Notificaciones proactivas |

#### ✅ Subtareas
1. **CI/CD Pipeline**
   - Configurar triggers automáticos
   - Implementar stages de build/test/deploy
   - Añadir gates de calidad
   - Configurar notificaciones

2. **Infrastructure as Code**
   - Definir infraestructura como código
   - Versionar configuraciones
   - Implementar environments
   - Automatizar provisioning

3. **Configuration Management**
   - Gestionar secrets
   - Centralizar configuraciones
   - Implementar feature flags
   - Sincronizar ambientes

4. **Observabilidad**
   - Configurar logging centralizado
   - Implementar métricas
   - Configurar tracing distribuido
   - Crear dashboards

5. **Self-Healing**
   - Configurar auto-scaling
   - Implementar health checks
   - Automatizar recovery
   - Definir políticas de reinicio

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Operations** | Google Cloud | Monitoring, logging, tracing | ✅ Gratuito (límites) |
| **Google Cloud Build** | Google Cloud | CI/CD serverless | ✅ Gratuito (120 min/día) |
| **Google Secret Manager** | Google Cloud | Gestión de secrets | ✅ Gratuito (6 versiones) |
| **Terraform** | HashiCorp | Infrastructure as Code | ✅ Gratuito (OSS) |
| **Pulumi** | Terceros | IaC con lenguajes de programación | ✅ Gratuito (individual) |
| **Ansible** | Red Hat | Configuration management | ✅ Gratuito (OSS) |
| **GitHub Actions** | Microsoft | CI/CD y automatización | ✅ Gratuito (límites) |
| **GitLab CI** | Terceros | DevOps platform | ✅ Gratuito (límites) |
| **Prometheus** | Open Source | Monitoreo y alerting | ✅ Gratuito |
| **Grafana** | Open Source | Visualización de métricas | ✅ Gratuito (OSS) |
| **Jaeger** | Open Source | Distributed tracing | ✅ Gratuito |
| **HashiCorp Vault** | HashiCorp | Secrets management | ✅ Gratuito (OSS) |
| **Dynatrace** | AI | Observabilidad con AI | 💰 Pago |

---

### 9. Mantenimiento

> *"Asegurar que el software funcione eficazmente y evolucione con las necesidades"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Software en producción | Aplicación desplegada |
| Logs y métricas | Datos de operación |
| Bug reports | Incidencias reportadas |
| Feature requests | Nuevas funcionalidades solicitadas |
| Performance metrics | Datos de rendimiento |
| Security advisories | Vulnerabilidades conocidas |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Patches de seguridad | Actualizaciones de seguridad |
| Bug fixes | Correcciones de errores |
| Performance improvements | Optimizaciones |
| New features | Nuevas funcionalidades |
| Updated documentation | Documentación actualizada |
| System health reports | Reportes de estado |

#### ✅ Subtareas
1. **Monitoreo proactivo**
   - Revisar métricas de performance
   - Analizar logs de errores
   - Identificar degradaciones
   - Predecir problemas potenciales

2. **Gestión de incidentes**
   - Triaje de bugs reportados
   - Análisis de causa raíz
   - Implementación de fixes
   - Comunicación con usuarios

3. **Actualizaciones de seguridad**
   - Monitorear vulnerabilidades
   - Aplicar patches de dependencias
   - Actualizar certificados
   - Realizar auditorías de seguridad

4. **Mejoras continuas**
   - Refactorizar código legacy
   - Optimizar performance
   - Actualizar dependencias
   - Mejorar UX basado en feedback

5. **Documentación y conocimiento**
   - Actualizar documentación técnica
   - Mantener runbooks
   - Documentar decisiones
   - Crear FAQs y guías

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Logging** | Google Cloud | Logs centralizados | ✅ Gratuito (50 GB/mes) |
| **Google Cloud Monitoring** | Google Cloud | Métricas y alertas | ✅ Gratuito (límites) |
| **Firebase Crashlytics** | Google | Reporte de crashes móviles | ✅ Gratuito |
| **Gemini AI** | Google | Análisis de logs con AI | ✅ Gratuito (límites) |
| **Dependabot** | GitHub | Actualizaciones automáticas de deps | ✅ Gratuito |
| **Renovate** | Open Source | Gestión de dependencias | ✅ Gratuito |
| **Snyk** | Seguridad | Vulnerabilidades en dependencias | ✅ Gratuito (200 tests/mes) |
| **Sentry** | Terceros | Error tracking | ✅ Gratuito (5K eventos/mes) |
| **Datadog** | AI | APM y observabilidad | 💰 Pago |
| **PagerDuty** | Terceros | Gestión de incidentes | 💰 Pago |
| **StatusPage** | Atlassian | Comunicación de estado | 💰 Pago |
| **Intercom** | Terceros | Soporte al usuario | 💰 Pago |
| **Zendesk** | Terceros | Tickets de soporte | 💰 Pago |

---

### 10. Observabilidad y AIOps

> *"Insights profundos del comportamiento del sistema con inteligencia artificial"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Logs de aplicación | Registros de eventos |
| Métricas de sistema | CPU, memoria, latencia, etc. |
| Traces distribuidos | Flujo de requests entre servicios |
| Eventos de infraestructura | Cambios, despliegues, incidentes |
| SLOs definidos | Objetivos de nivel de servicio |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Dashboards en tiempo real | Visualización del estado del sistema |
| Alertas inteligentes | Notificaciones basadas en AI |
| Root cause analysis | Identificación automática de causas |
| Performance baselines | Métricas de referencia |
| Capacity forecasts | Predicciones de uso de recursos |
| Incident reports | Documentación de incidentes |

#### ✅ Subtareas
1. **Instrumentación**
   - Implementar logging estructurado
   - Añadir métricas de aplicación
   - Configurar tracing distribuido
   - Definir SLIs/SLOs

2. **Agregación y análisis**
   - Centralizar logs
   - Correlacionar eventos
   - Detectar anomalías
   - Establecer baselines

3. **Visualización**
   - Crear dashboards por servicio
   - Configurar vistas ejecutivas
   - Implementar drill-down capabilities
   - Diseñar alertas visuales

4. **Automatización con AI**
   - Configurar detección de anomalías
   - Implementar correlación de alertas
   - Activar predicción de incidentes
   - Habilitar remediation automática

5. **Mejora continua**
   - Revisar SLOs periódicamente
   - Optimizar alertas (reducir noise)
   - Actualizar dashboards
   - Documentar postmortems

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Trace** | Google Cloud | Tracing distribuido | ✅ Gratuito (límites) |
| **Google Cloud Profiler** | Google Cloud | Profiling de aplicaciones | ✅ Gratuito |
| **Google Cloud Error Reporting** | Google Cloud | Agregación de errores | ✅ Gratuito |
| **Google Cloud Monitoring** | Google Cloud | Métricas y alertas | ✅ Gratuito (límites) |
| **Prometheus** | Open Source | Monitoreo de métricas | ✅ Gratuito |
| **Grafana** | Open Source | Dashboards y visualización | ✅ Gratuito (OSS) |
| **Loki** | Grafana | Agregación de logs | ✅ Gratuito (OSS) |
| **Jaeger** | Open Source | Distributed tracing | ✅ Gratuito |
| **OpenTelemetry** | Open Source | Estándar de observabilidad | ✅ Gratuito |
| **Elastic Stack (ELK)** | Elastic | Logs, métricas, APM | ✅ Gratuito (básico) |
| **New Relic One** | AI | Observabilidad con AI | ✅ Gratuito (100GB/mes) |
| **Splunk** | AI | Análisis de datos operacionales | 💰 Pago |
| **Dynatrace** | AI | Full-stack observability | 💰 Pago |

---

### 11. Seguridad y Cumplimiento

> *"Protección integral y cumplimiento normativo a lo largo del SDLC"*

#### 📥 Input (Entradas)
| Elemento | Descripción |
|----------|-------------|
| Requisitos regulatorios | GDPR, HIPAA, PCI-DSS, SOC2 |
| Políticas de seguridad | Estándares organizacionales |
| Threat models | Análisis de amenazas |
| Código fuente | Para análisis estático |
| Aplicación desplegada | Para análisis dinámico |
| Dependencias | Librerías de terceros |

#### 📤 Output (Salidas)
| Entregable | Descripción |
|------------|-------------|
| Security scan reports | Resultados de escaneos |
| Compliance reports | Evidencia de cumplimiento |
| Vulnerability assessments | Evaluación de vulnerabilidades |
| Security policies | Políticas documentadas |
| Audit trails | Registros de auditoría |
| Remediation plans | Planes de corrección |
| Security certifications | Certificaciones obtenidas |

#### ✅ Subtareas
1. **Shift-Left Security**
   - Implementar SAST en desarrollo
   - Escanear dependencias
   - Revisar código en PRs
   - Entrenar developers en seguridad

2. **Testing de seguridad**
   - Ejecutar DAST en staging
   - Realizar penetration testing
   - Escanear infraestructura
   - Validar configuraciones

3. **Protección en runtime**
   - Implementar WAF
   - Configurar RASP
   - Monitorear comportamiento anómalo
   - Proteger secrets

4. **Cumplimiento normativo**
   - Mapear requisitos regulatorios
   - Implementar controles
   - Generar evidencia
   - Preparar auditorías

5. **Respuesta a incidentes**
   - Definir playbooks
   - Configurar alertas de seguridad
   - Establecer proceso de respuesta
   - Documentar incidentes

#### 🛠️ Herramientas Recomendadas

| Herramienta | Tipo | Descripción | Precio |
|-------------|------|-------------|--------|
| **Google Cloud Security Command Center** | Google Cloud | Centro de seguridad unificado | 💰 Pago (tier gratuito) |
| **Google Cloud Armor** | Google Cloud | WAF y DDoS protection | 💰 Pago |
| **Google Cloud DLP** | Google Cloud | Protección de datos sensibles | 💰 Pago |
| **reCAPTCHA Enterprise** | Google Cloud | Protección contra bots | ✅ Gratuito (1M assessments) |
| **OWASP ZAP** | Open Source | DAST gratuito | ✅ Gratuito |
| **SonarQube** | Open Source | SAST y code quality | ✅ Gratuito (Community) |
| **Snyk** | Seguridad | Vulnerabilidades en código y deps | ✅ Gratuito (límites) |
| **Trivy** | Open Source | Container security scanning | ✅ Gratuito |
| **Checkov** | Open Source | IaC security scanning | ✅ Gratuito |
| **tfsec** | Open Source | Terraform security scanner | ✅ Gratuito |
| **Dependabot** | GitHub | Security updates automáticos | ✅ Gratuito |
| **GitHub Advanced Security** | Microsoft | SAST, secrets, deps scanning | 💰 Pago |
| **Checkmarx** | AI | SAST empresarial | 💰 Pago |
| **Prisma Cloud** | Palo Alto | Cloud security posture | 💰 Pago |
| **Vault** | HashiCorp | Secrets management | ✅ Gratuito (OSS) |

---

## Matriz de Herramientas por Etapa

### Herramientas Google y Gratuitas Destacadas

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    SDLC - Herramientas Recomendadas                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ ETAPA                    │ GOOGLE                │ GRATUITAS/OPEN SOURCE   │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Requisitos              │ Docs, Forms, Meet,    │ Notion, Trello, Miro    │
│                          │ Gemini AI             │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Planificación            │ Sheets, Calendar,     │ Jira, Trello, ClickUp   │
│                          │ Chat                  │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Diseño                   │ Slides, Drawings      │ Figma, Draw.io, Penpot  │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Microservicios          │ GKE, Cloud Run        │ Docker, K8s, Istio      │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Desarrollo               │ Cloud Repos, Firebase,│ GitHub, VS Code, GitLab │
│                          │ Gemini Code Assist    │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Testing                  │ Firebase Test Lab,    │ Jest, Playwright, JMeter│
│                          │ Lighthouse            │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Despliegue               │ Cloud Deploy, App     │ GitHub Actions, ArgoCD  │
│                          │ Engine, Cloud Run     │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ DevOps                   │ Cloud Build, Cloud    │ Terraform, Prometheus,  │
│                          │ Operations            │ Grafana                 │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Mantenimiento            │ Cloud Logging,        │ Sentry, Snyk, Dependabot│
│                          │ Crashlytics           │                         │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Observabilidad           │ Cloud Trace, Profiler,│ Prometheus, Grafana,    │
│                          │ Error Reporting       │ OpenTelemetry           │
├──────────────────────────┼───────────────────────┼─────────────────────────┤
│ Seguridad                │ Security Command      │ OWASP ZAP, Trivy,       │
│                          │ Center, Cloud Armor   │ SonarQube, Snyk         │
└──────────────────────────┴───────────────────────┴─────────────────────────┘
```

---

## Diagrama del Ciclo SDLC

```mermaid
flowchart TB
    subgraph Planning["📋 PLANNING"]
        A[Análisis de Requisitos] --> B[Planificación]
    end
    
    subgraph Design["🎨 DESIGN"]
        B --> C[Diseño y Prototipado]
        C --> D[Arquitectura Microservicios]
    end
    
    subgraph Build["⚙️ BUILD"]
        D --> E[Desarrollo]
        E --> F[Testing]
    end
    
    subgraph Release["🚀 RELEASE"]
        F --> G[Despliegue]
        G --> H[Integración DevOps]
    end
    
    subgraph Operate["🔧 OPERATE"]
        H --> I[Mantenimiento]
        I --> J[Observabilidad/AIOps]
    end
    
    subgraph Secure["🔒 SECURE"]
        K[Seguridad y Cumplimiento]
    end
    
    K -.-> A
    K -.-> B
    K -.-> C
    K -.-> D
    K -.-> E
    K -.-> F
    K -.-> G
    K -.-> H
    K -.-> I
    K -.-> J
    
    J --> A
    
    style Planning fill:#e3f2fd
    style Design fill:#f3e5f5
    style Build fill:#e8f5e9
    style Release fill:#fff3e0
    style Operate fill:#fce4ec
    style Secure fill:#ffebee
```

---

## Referencias

1. **Typo App Blog** - *AI-Driven SDLC: The Future of Software Development*  
   [https://typoapp.io/blog/ai-driven-sdlc](https://typoapp.io/blog/ai-driven-sdlc)

2. **Google Cloud Documentation**  
   [https://cloud.google.com/docs](https://cloud.google.com/docs)

3. **OWASP - Open Web Application Security Project**  
   [https://owasp.org](https://owasp.org)

4. **The Twelve-Factor App**  
   [https://12factor.net](https://12factor.net)

5. **DevOps Handbook**  
   Kim, G., Humble, J., Debois, P., & Willis, J.

6. **Site Reliability Engineering (SRE)**  
   [https://sre.google](https://sre.google)

---

> 📝 **Nota**: Este documento está diseñado para ser una guía de referencia viva que debe actualizarse regularmente conforme evolucionan las herramientas y prácticas del mercado.

---

*Documento generado como parte de las guías de desarrollo de MyBling*
