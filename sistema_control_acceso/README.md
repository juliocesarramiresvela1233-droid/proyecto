# Sistema de Control de Entradas y Salidas

Este proyecto junta:

- Login con selección de perfil.
- Panel Directivo.
- Panel Administrativo.
- Panel Estudiante.

## Cómo abrirlo

Abre `index.html` en el navegador.

## Usuarios de prueba

### Directivo
- Usuario: `directivo`
- Contraseña: `directivo123`
- Perfil que debe seleccionar: `Directivo`

### Administrativo
- Usuario: `admin`
- Contraseña: `admin123`
- Perfil que debe seleccionar: `Administrativo`

### Estudiante
- Usuario: `estudiante`
- Contraseña: `estudiante123`
- Perfil que debe seleccionar: `Estudiante`

## Validación

El sistema valida dos cosas:

1. Que el usuario y contraseña existan.
2. Que el perfil seleccionado coincida con el perfil real del usuario.

Ejemplo: si escribes `admin / admin123`, pero seleccionas `Estudiante`, el sistema no te dejará entrar.

## Nota importante

Este es un prototipo frontend. Las contraseñas están en `js/data.js` solo para demostración. En una aplicación real, la validación debe hacerse desde backend/base de datos.
