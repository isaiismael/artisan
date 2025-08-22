# Landing Page: Comandos Artisan de Laravel

Esta landing ofrece una referencia rápida y filtrable de los comandos más comunes (y algunos avanzados) de **Laravel Artisan**.

## Características
- Lista agrupada por categorías (básicos, generadores, migraciones, queues, testing, otros)
- Buscador instantáneo (filtra por nombre, firma, descripción o tags)
- Botón para copiar `php artisan <comando>`
- Diseño responsive oscuro
- 100% estática, sin dependencias externas (salvo fuente Google)

## Uso
Abre simplemente `index.html` en tu navegador.

## Nota de versión
Los comandos dependen de la versión de Laravel y de paquetes instalados (Horizon, Octane, Passport, etc.). Ejecuta en tu proyecto:

```bash
php artisan list
```

para la lista completa y exacta.

## Contribuir / Extender
Edita `assets/js/commands.js` y añade objetos al array `ARTISAN_COMMANDS`.

```js
{
  name: 'make:algo',
  signature: 'make:algo Nombre [--flag]',
  description: 'Explicación corta.',
  category: 'generadores',
  tags: ['custom']
}
```

Luego refresca el navegador.

## Licencia
Uso educativo. Laravel es una marca de Taylor Otwell. Esta recopilación no es oficial.
