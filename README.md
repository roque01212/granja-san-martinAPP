# Granja San Martín — stock móvil

MVP de inventario avícola para Android e iOS. Usa Expo SDK 57, React Native, TypeScript y Supabase Cloud Free.

## Qué incluye

- Login por correo, recuperación de contraseña y roles Admin/Encargado/Vendedor.
- Turno compartido con apertura, ventas, ingresos, conciliación y cierre PDF.
- Stock en cajas, bandejas y huevos sueltos.
- Historial, deudas, cobros y pagos.
- Cola SQLite para ventas, ingresos y cobros sin conexión.
- RPC PostgreSQL idempotentes, RLS y stock negativo con diferencia revisable.
- Modo demostración disponible mientras Supabase no esté configurado.

## Puesta en marcha

1. Liberá al menos 1 GB de espacio e instalá dependencias con `npm install --legacy-peer-deps`.
2. Copiá `.env.example` como `.env.local`.
3. Creá un proyecto Supabase Free en São Paulo y completá URL, publishable key e ID del establecimiento.
4. Vinculá el proyecto con `npx supabase link` y aplicá `npx supabase db push`.
5. En Supabase Auth creá las cuentas internas. El registro público permanece deshabilitado.
6. Para asignar el primer Admin, definí temporalmente `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` en tu terminal y ejecutá `node scripts/set-role.mjs correo@ejemplo.com admin "Nombre"`.
7. Ejecutá `npm start` y abrí Android o iOS.

La service-role key nunca debe copiarse a archivos `.env` usados por Expo ni incluirse en la aplicación.

## Desarrollo local

Supabase CLI requiere Docker. Usá `npm run supabase:start`, `npm run supabase:reset` y `npm run db:types`. La migración principal está en `supabase/migrations` y las pruebas pgTAP en `supabase/tests`.

## Respaldo semanal

Con el proyecto vinculado, ejecutá `npm run backup`. Los archivos se guardan bajo `backups/`, carpeta ignorada por Git. Probá restauraciones periódicamente en un proyecto local o separado.

## Costos

La arquitectura evita Storage y Edge Functions. Realtime sólo observa stock, turno y diferencias; los historiales están paginados a 50 filas. Revisá mensualmente Database, Egress y Realtime en Usage. Al 70% de cualquier límite, archivá datos o evaluá el siguiente plan; la app no activa servicios pagos.

## Comandos

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run supabase:reset`
- `npm run backup`
