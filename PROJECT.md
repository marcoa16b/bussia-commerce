📄 Resumen de Proyecto: eCommerce Multi-Tenant SaaS (MVP)

Este proyecto busca construir el Producto Mínimo Viable (MVP) de una plataforma de comercio electrónico multi-tenant, modelada como un servicio de suscripción (SaaS).
🎯 Objetivo del MVP

Crear una plataforma donde un usuario (el Vendedor o Tenant) pueda registrarse, crear su propia tienda bajo un subdominio, subir productos y procesar un pedido de forma sencilla.
💻 Stack Tecnológico
Componente Tecnología Notas
Full Stack Framework Next.js (App Router) Usaremos Server Components y Server Actions/API Routes para gestionar la lógica de backend y la persistencia de datos.
Base de Datos PostgreSQL (Recomendado) Robustez para datos transaccionales. Necesita la clave tenant_id en las tablas de negocio.
Estilización Tailwind CSS Para un desarrollo de UI rápido y escalable.
Alojamiento Vercel (Ideal para Next.js y Subdominios)
🔑 Estructura Clave (Multi-Tenant)

La clave es el aislamiento de datos (Tenant ID) y el routing por subdominio.

1.  Gestión de Routing

    Dominio Principal (Plataforma): Aloja el marketing, el registro y el panel de control del vendedor.

        Ejemplo: tuplataforma.com (Rutas /signup, /dashboard, /pricing).

    Subdominios (Tienda Pública): Aloja el storefront del vendedor.

        Ejemplo: [storeName].tuplataforma.com (Rutas /, /products/[slug]).

Acción Requerida: Configurar el routing para leer el hostname de la solicitud (usando un middleware o Server Component en Next.js) y extraer el storeName para buscar el tenant_id asociado. 2. Modelo de Datos Mínimo (Esquema)

Se necesitan dos tipos de tablas principales:

    Tablas de Usuarios/Plataforma:

        Users: id, email, password_hash, tenant_id (FK a la tabla Tenants).

    Tablas Multi-Tenant (Negocio): TODAS deben tener tenant_id como clave de aislamiento.

Tabla Campos Clave Relación
Tenants id, store_name, subdomain, custom_domain (para futuro) Maestro de las tiendas.
Products id, tenant_id (FK), name, description, price Productos de cada tienda.
Categories id, tenant_id (FK), name Opcional en el MVP, pero útil para organizar.
Orders id, tenant_id (FK), customer_info, status, total Seguimiento de las ventas.

## 📊 Esquema Detallado de Base de Datos

Basado en los requerimientos para el MVP, aquí se detalla el esquema completo de tablas para Supabase. Todas las tablas de negocio incluyen `tenant_id` para aislamiento multi-tenant. Se asume el uso de Supabase Auth para usuarios, con `auth.users` como tabla base.

### Tablas Existentes

- **tenants**
  - `id` (uuid, primary key)
  - `created_at` (timestamp)
  - `subdomain` (text, unique)
  - `owner_id` (uuid, FK to auth.users.id)

### Nuevas Tablas

- **user_profiles**

  - `id` (uuid, primary key)
  - `user_id` (uuid, FK to auth.users.id, unique)
  - `tenant_id` (uuid, FK to tenants.id)
  - `full_name` (text)
  - `phone` (text, nullable)
  - `address` (text, nullable)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

- **store_configs**

  - `tenant_id` (uuid, primary key, FK to tenants.id)
  - `store_name` (text)
  - `primary_color` (text, e.g., '#007bff')
  - `secondary_color` (text, nullable)
  - `accent_color` (text, nullable)
  - `border_radius` (text, e.g., '0px', '4px', '8px')
  - `shadow_level` (text, e.g., 'none', 'sm', 'md', 'lg')
  - `font_family` (text, e.g., 'Inter, sans-serif')
  - `logo_url` (text, nullable)
  - `description` (text, nullable)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

- **categories**

  - `id` (uuid, primary key)
  - `tenant_id` (uuid, FK to tenants.id)
  - `name` (text)
  - `parent_id` (uuid, FK to categories.id, nullable)
  - `description` (text, nullable)
  - `created_at` (timestamp)

- **products**

  - `id` (uuid, primary key)
  - `tenant_id` (uuid, FK to tenants.id)
  - `category_id` (uuid, FK to categories.id, nullable)
  - `name` (text)
  - `description` (text)
  - `base_price` (decimal)
  - `image_url` (text, nullable)
  - `is_active` (boolean, default true)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

- **product_variants**

  - `id` (uuid, primary key)
  - `product_id` (uuid, FK to products.id)
  - `name` (text)
  - `sku` (text, nullable)
  - `price_adjustment` (decimal, default 0)
  - `stock_quantity` (integer, default 0)
  - `attributes` (jsonb, e.g., {'size': 'M', 'color': 'Blue'})
  - `is_active` (boolean, default true)
  - `created_at` (timestamp)

- **carts**

  - `id` (uuid, primary key)
  - `tenant_id` (uuid, FK to tenants.id)
  - `session_id` (text, unique per session)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

- **cart_items**
  - `id` (uuid, primary key)
  - `cart_id` (uuid, FK to carts.id)
  - `product_id` (uuid, FK to products.id)
  - `variant_id` (uuid, FK to product_variants.id, nullable)
  - `quantity` (integer)
  - `added_at` (timestamp)

### Notas

- Todas las tablas de negocio deben tener RLS habilitado con políticas que verifiquen `tenant_id = auth.jwt() ->> 'tenant_id'` o similar, basado en el contexto.
- Para el carrito, se usa `session_id` ya que no hay autenticación para clientes en el MVP.
- Las categorías soportan jerarquía con `parent_id`.
- Las variantes permiten personalización de productos con ajustes de precio y stock.

✅ Tareas Iniciales para el Desarrollador

    Inicialización del Proyecto: Crear un nuevo proyecto Next.js 14+ con App Router, TypeScript, y Tailwind CSS.

    Configuración de DB: Conectar a PostgreSQL (usando Prisma, Drizzle, o un ORM de preferencia) y definir los esquemas Tenants y Users.

    Flujo de Autenticación: Implementar registro e inicio de sesión básico para el Vendedor (usando NextAuth o manual). Al registrar, se debe crear un registro en Tenants.

    Middleware de Tenancy: Crear un middleware en Next.js que, al recibir una solicitud en *.tuplataforma.com, identifique el tenant_id y lo haga accesible a los Server Components.

    Página de Dashboard (Vendedor): Ruta simple (/dashboard) para el Vendedor autenticado, mostrando "Bienvenido, [Store Name]".

    Página de Storefront (Pública): Ruta dinámica (e.g., app/[storeName]/page.tsx) que use el tenant_id para cargar y mostrar una lista de productos de esa tienda.

## 📋 Plan Actualizado con Supabase

Hemos adaptado el plan original para usar Supabase como base de datos, autenticación y almacenamiento, simplificando la implementación y reduciendo el tiempo de desarrollo.

### 💻 Stack Tecnológico Actualizado

- **Full Stack Framework**: Next.js (App Router) con Server Components y Server Actions.
- **Base de Datos**: Supabase (PostgreSQL) con tenant_id para aislamiento multi-tenant.
- **Autenticación**: Supabase Auth para registro e inicio de sesión.
- **Almacenamiento**: Supabase Storage para imágenes de productos, con prefijos por tenant (e.g., tenant_id/).
- **Estilización**: Tailwind CSS.
- **Alojamiento**: Vercel con soporte para subdominios wildcard.

### 🔑 Estructura Multi-Tenant

- Aislamiento de datos mediante tenant_id en todas las tablas de negocio.
- Routing: dominio principal para plataforma, subdominios para tiendas.
- Seguridad: Row Level Security (RLS) en Supabase para aislamiento automático.

### ✅ Lista de Tareas Detallada

1. Configurar proyecto Supabase e instalar dependencias (@supabase/supabase-js, @supabase/ssr).
2. Configurar variables de entorno para Supabase.
3. Definir esquemas en Supabase: Tenants, Users, Products, Categories, Orders con tenant_id.
4. Habilitar RLS en todas las tablas con políticas basadas en tenant_id.
5. Implementar autenticación con Supabase Auth: registro, login, gestión de sesiones.
6. Crear middleware para detectar subdominio y establecer contexto de tenant.
7. Construir dashboard del vendedor (/dashboard): mostrar info de tienda, listar/agregar productos.
8. Construir storefront público ([storeName].domain.com): mostrar productos, checkout básico.
9. Integrar Supabase Storage para imágenes con aislamiento por tenant.
10. Implementar creación y gestión básica de pedidos.
11. Configurar Vercel para routing de subdominios wildcard.
12. Agregar categorías a productos y storefront.
13. Probar aislamiento multi-tenant y flujos básicos.
14. Desplegar en Vercel y verificar funcionalidad.
