// Dataset de comandos Artisan organizado por categorías
// Nota: Algunos comandos pueden variar o añadirse según versión de Laravel.
// Siempre confirma con `php artisan list` en tu proyecto.
window.ARTISAN_COMMANDS = [
  // Básicos
  {
    name: 'list', signature: 'list [--raw] [--format=FORMAT] [--short]',
    description: 'Lista todos los comandos disponibles.',
    category: 'basicos', tags: ['ayuda','descubrir']
  },
  {
    name: 'help', signature: 'help <command>',
    description: 'Muestra ayuda detallada de un comando.',
    category: 'basicos', tags: ['ayuda']
  },
  {
    name: 'about', signature: 'about',
    description: 'Información del entorno de la aplicación.',
    category: 'basicos', tags: ['info']
  },
  {
    name: 'tinker', signature: 'tinker',
    description: 'Shell interactiva (REPL) para interactuar con la app.',
    category: 'basicos', tags: ['debug','interactivo']
  },
  {
    name: 'serve', signature: 'serve [--host=HOST] [--port=PORT] [--tries=TRIES] [--no-reload]',
    description: 'Inicia servidor de desarrollo PHP interno.',
    category: 'basicos', tags: ['dev','servidor']
  },
  {
    name: 'env', signature: 'env',
    description: 'Muestra el valor de APP_ENV.',
    category: 'basicos', tags: ['config']
  },
  // Generadores (make:*)
  { name: 'make:controller', signature: 'make:controller Name [--model=MODEL] [--invokable] [--resource] [--api] [--parent=...]', description: 'Crea un nuevo controlador.', category: 'generadores', tags: ['mvc','http']},
  { name: 'make:model', signature: 'make:model Name [--migration] [--factory] [--seed] [--all] [--pivot] [--policy]', description: 'Genera un modelo Eloquent y opcionalmente recursos asociados.', category: 'generadores', tags: ['eloquent','db']},
  { name: 'make:migration', signature: 'make:migration create_table_name --create=table', description: 'Crea una nueva migración de base de datos.', category: 'generadores', tags: ['db','schema']},
  { name: 'make:seeder', signature: 'make:seeder Name', description: 'Genera una clase seeder.', category: 'generadores', tags: ['db','seed']},
  { name: 'make:factory', signature: 'make:factory Name [--model=Model]', description: 'Genera una factory para tests / seeders.', category: 'generadores', tags: ['tests','db']},
  { name: 'make:policy', signature: 'make:policy Name [--model=Model]', description: 'Genera una política de autorización.', category: 'generadores', tags: ['auth','seguridad']},
  { name: 'make:middleware', signature: 'make:middleware Name', description: 'Genera un middleware.', category: 'generadores', tags: ['http','pipeline']},
  { name: 'make:request', signature: 'make:request Name', description: 'Genera una Form Request (validación).', category: 'generadores', tags: ['validacion','http']},
  { name: 'make:resource', signature: 'make:resource Name', description: 'Genera una API Resource (transformador JSON).', category: 'generadores', tags: ['api','serializacion']},
  { name: 'make:event', signature: 'make:event Name', description: 'Genera un evento.', category: 'generadores', tags: ['eventos']},
  { name: 'make:listener', signature: 'make:listener Name [--event=EventClass]', description: 'Genera un listener para eventos.', category: 'generadores', tags: ['eventos']},
  { name: 'make:job', signature: 'make:job Name [--sync]', description: 'Genera un job (sincrónico o para queue).', category: 'generadores', tags: ['queue','jobs']},
  { name: 'make:notification', signature: 'make:notification Name', description: 'Genera una notificación.', category: 'generadores', tags: ['notificaciones']},
  { name: 'make:mail', signature: 'make:mail Name [--markdown=template]', description: 'Genera una clase de email.', category: 'generadores', tags: ['mail']},
  { name: 'make:observer', signature: 'make:observer Name --model=Model', description: 'Genera un observer para eventos de modelo.', category: 'generadores', tags: ['eloquent','eventos']},
  { name: 'make:rule', signature: 'make:rule Name', description: 'Genera una regla de validación personalizada.', category: 'generadores', tags: ['validacion']},
  { name: 'make:command', signature: 'make:command Name', description: 'Genera un comando Artisan personalizado.', category: 'generadores', tags: ['cli']},
  { name: 'make:test', signature: 'make:test Name [--unit] [--pest]', description: 'Genera una clase de prueba (feature o unit).', category: 'generadores', tags: ['tests']},
  { name: 'make:channel', signature: 'make:channel Name', description: 'Genera un canal de broadcast.', category: 'generadores', tags: ['broadcast']},
  { name: 'make:provider', signature: 'make:provider Name', description: 'Genera un service provider.', category: 'generadores', tags: ['container','bootstrapping']},
  { name: 'make:component', signature: 'make:component Name', description: 'Genera un componente Blade + clase.', category: 'generadores', tags: ['blade','ui']},
  { name: 'make:livewire', signature: 'make:livewire Name', description: 'Genera un componente Livewire (si instalado).', category: 'generadores', tags: ['livewire','ui']},
  { name: 'make:cast', signature: 'make:cast Name', description: 'Genera una clase de casteo de atributos.', category: 'generadores', tags: ['eloquent']},
  { name: 'make:scope', signature: 'make:scope Name', description: 'Genera un scope global/local para modelos.', category: 'generadores', tags: ['eloquent']},
  { name: 'make:resource', signature: 'make:resource Name --collection', description: 'Genera un recurso de API o colección.', category: 'generadores', tags: ['api']},
  // Migraciones & DB
  { name: 'migrate', signature: 'migrate [--force] [--path=...] [--step]', description: 'Ejecuta migraciones pendientes.', category: 'migraciones', tags: ['db']},
  { name: 'migrate:rollback', signature: 'migrate:rollback [--step=STEP] [--batch=BATCH]', description: 'Revierte la última tanda de migraciones.', category: 'migraciones', tags: ['db','rollback']},
  { name: 'migrate:reset', signature: 'migrate:reset', description: 'Revierte todas las migraciones.', category: 'migraciones', tags: ['db','rollback']},
  { name: 'migrate:fresh', signature: 'migrate:fresh [--seed]', description: 'Elimina todas las tablas y migra desde cero.', category: 'migraciones', tags: ['db','rebuild']},
  { name: 'migrate:refresh', signature: 'migrate:refresh [--seed] [--step=STEP]', description: 'Rollback + migrate para refrescar el esquema.', category: 'migraciones', tags: ['db','rebuild']},
  { name: 'db:seed', signature: 'db:seed [--class=ClassName] [--force]', description: 'Ejecuta los seeders (por defecto DatabaseSeeder).', category: 'migraciones', tags: ['db','seed']},
  { name: 'schema:dump', signature: 'schema:dump [--prune]', description: 'Genera un dump de esquema para acelerar migraciones.', category: 'migraciones', tags: ['db','optimizacion']},
  { name: 'db:wipe', signature: 'db:wipe [--database=...] [--drop-views] [--drop-types]', description: 'Limpia la base de datos (tablas, vistas, tipos).', category: 'migraciones', tags: ['db','reset']},
  { name: 'db:show', signature: 'db:show [--database=...]', description: 'Muestra información de conexión y tablas.', category: 'migraciones', tags: ['db','info']},
  // Queues / Jobs / Eventos
  { name: 'queue:work', signature: 'queue:work [connection] [--queue=...] [--tries=...] [--timeout=...]', description: 'Procesa jobs de la cola hasta que se detenga.', category: 'queues', tags: ['queue','workers']},
  { name: 'queue:listen', signature: 'queue:listen [connection]', description: 'Escucha continuamente la cola (deprecated vs work).', category: 'queues', tags: ['queue']},
  { name: 'queue:retry', signature: 'queue:retry <id|all>', description: 'Reintenta jobs fallidos.', category: 'queues', tags: ['queue','retry']},
  { name: 'queue:failed', signature: 'queue:failed', description: 'Lista jobs fallidos.', category: 'queues', tags: ['queue','debug']},
  { name: 'queue:forget', signature: 'queue:forget <id>', description: 'Elimina un job fallido del registro.', category: 'queues', tags: ['queue']},
  { name: 'queue:flush', signature: 'queue:flush', description: 'Elimina todos los jobs fallidos.', category: 'queues', tags: ['queue','limpieza']},
  { name: 'queue:table', signature: 'queue:table', description: 'Genera migración para tabla de jobs.', category: 'queues', tags: ['queue','db']},
  { name: 'horizon', signature: 'horizon', description: 'Panel y worker manager de Horizon (si instalado).', category: 'queues', tags: ['horizon','queue']},
  { name: 'event:generate', signature: 'event:generate', description: 'Genera listeners y eventos faltantes.', category: 'queues', tags: ['eventos']},
  // Testing
  { name: 'test', signature: 'test [--filter=PATTERN] [--parallel] [--testsuite=SUITE] [--coverage]', description: 'Ejecuta el suite de pruebas (Pest o PHPUnit).', category: 'testing', tags: ['tests']},
  { name: 'test:coverage', signature: 'test --coverage', description: 'Atajo conceptual para cobertura (usa --coverage).', category: 'testing', tags: ['tests','coverage']},
  // Cache / Optimización / Limpieza
  { name: 'optimize', signature: 'optimize [--force]', description: 'Optimiza la app (carga compilada).', category: 'otros', tags: ['cache','performance']},
  { name: 'optimize:clear', signature: 'optimize:clear', description: 'Limpia todos los cachés (route, config, view, etc).', category: 'otros', tags: ['cache','limpieza']},
  { name: 'config:cache', signature: 'config:cache', description: 'Genera caché de configuración.', category: 'otros', tags: ['cache','config']},
  { name: 'config:clear', signature: 'config:clear', description: 'Limpia caché de configuración.', category: 'otros', tags: ['cache','config']},
  { name: 'route:list', signature: 'route:list [--columns=...] [--path=...] [--method=...]', description: 'Lista rutas registradas.', category: 'otros', tags: ['routes','debug']},
  { name: 'route:cache', signature: 'route:cache', description: 'Genera caché de rutas.', category: 'otros', tags: ['cache','routes']},
  { name: 'route:clear', signature: 'route:clear', description: 'Limpia caché de rutas.', category: 'otros', tags: ['cache','routes']},
  { name: 'view:cache', signature: 'view:cache', description: 'Precompila vistas Blade.', category: 'otros', tags: ['cache','blade']},
  { name: 'view:clear', signature: 'view:clear', description: 'Limpia vistas compiladas.', category: 'otros', tags: ['cache','blade']},
  { name: 'cache:clear', signature: 'cache:clear', description: 'Limpia el cache de la app.', category: 'otros', tags: ['cache']},
  { name: 'cache:forget', signature: 'cache:forget <key>', description: 'Elimina una clave específica del cache.', category: 'otros', tags: ['cache']},
  { name: 'package:discover', signature: 'package:discover', description: 'Re-registra providers & facades de paquetes.', category: 'otros', tags: ['packages','autodiscovery']},
  { name: 'storage:link', signature: 'storage:link', description: 'Crea enlace simbólico storage/app/public -> public/storage.', category: 'otros', tags: ['filesystem','assets']},
  { name: 'schedule:run', signature: 'schedule:run', description: 'Fuerza la ejecución de tareas programadas actuales.', category: 'otros', tags: ['schedule','cron']},
  { name: 'schedule:list', signature: 'schedule:list', description: 'Muestra listado de eventos programados.', category: 'otros', tags: ['schedule','cron']},
  { name: 'schedule:test', signature: 'schedule:test [expression]', description: 'Prueba una expresión de schedule rápidamente.', category: 'otros', tags: ['schedule','cron']},
  { name: 'schedule:work', signature: 'schedule:work', description: 'Ejecuta el scheduler en loop (sin cron externo).', category: 'otros', tags: ['schedule']},
  { name: 'schedule:clear-cache', signature: 'schedule:clear-cache', description: 'Limpia el caché de programación.', category: 'otros', tags: ['schedule','cache']},
  { name: 'event:list', signature: 'event:list', description: 'Lista eventos/disparadores registrados.', category: 'otros', tags: ['eventos']},
  { name: 'vendor:publish', signature: 'vendor:publish [--provider=...] [--tag=...] [--force]', description: 'Publica assets / config de paquetes.', category: 'otros', tags: ['packages']},
  { name: 'key:generate', signature: 'key:generate [--show] [--force]', description: 'Genera APP_KEY aleatoria.', category: 'otros', tags: ['seguridad','config']},
  { name: 'app:name', signature: 'app:name NewNamespace', description: 'Cambia el namespace base de la app.', category: 'otros', tags: ['refactor']},
  { name: 'lang:publish', signature: 'lang:publish [--force]', description: 'Publica archivos de idioma nativos (>=10).', category: 'otros', tags: ['localizacion']},
  { name: 'cache:prune-stale-tags', signature: 'cache:prune-stale-tags', description: 'Limpia tags obsoletas en caches soportados.', category: 'otros', tags: ['cache','mantenimiento']},
  { name: 'db:monitor', signature: 'db:monitor [--databases=...] [--interval=...]', description: 'Monitorea uso de la DB (>=10).', category: 'otros', tags: ['db','monitoring']},
  { name: 'model:prune', signature: 'model:prune [--model=...] [--pretend]', description: 'Ejecuta pruning de modelos configurados.', category: 'otros', tags: ['mantenimiento','eloquent']},
  { name: 'model:show', signature: 'model:show Model [--json] [--all]', description: 'Muestra info de un modelo (atributos, casts).', category: 'otros', tags: ['eloquent','debug']},
  { name: 'security:scan', signature: 'security:scan', description: 'Escanea vulnerabilidades conocidas (si disponible).', category: 'otros', tags: ['seguridad']},
  { name: 'queue:prune-batches', signature: 'queue:prune-batches [--hours=24]', description: 'Limpia batch records antiguos.', category: 'otros', tags: ['queue','mantenimiento']},
  { name: 'sanctum:prune-expired', signature: 'sanctum:prune-expired', description: 'Borra tokens expirados de Sanctum.', category: 'otros', tags: ['auth','sanctum']},
  { name: 'passport:install', signature: 'passport:install', description: 'Instala keys y clients OAuth (Passport).', category: 'otros', tags: ['auth','oauth']},
  { name: 'octane:start', signature: 'octane:start [--server=...] [--workers=...]', description: 'Arranca servidor Octane (si instalado).', category: 'otros', tags: ['performance','servidor']},
];
