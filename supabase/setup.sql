-- Ejecuta TODO este archivo en Supabase > SQL Editor > New query > Run

-- 1. Tabla de contenidos editables
create table if not exists content (
  key text primary key,
  value text not null default ''
);

-- 2. Seguridad (RLS): todos leen, solo el admin logueado escribe
alter table content enable row level security;

create policy "lectura publica" on content
  for select using (true);

create policy "admin escribe" on content
  for all to authenticated
  using (true) with check (true);

-- 3. Textos iniciales
insert into content (key, value) values
  ('brand_name', 'NutriVida Studio'),
  ('hero_title', 'Come bien, siéntete mejor, sin dietas imposibles'),
  ('hero_subtitle', 'Planes de alimentación personalizados para tu estilo de vida, con acompañamiento real de una nutricionista.'),
  ('hero_button', 'Agenda tu primera consulta por WhatsApp'),
  ('hero_image', ''),
  ('services_title', 'Servicios'),
  ('service_1_title', 'Consulta inicial'),
  ('service_1_text', 'Evaluamos tus hábitos, objetivos y estilo de vida para diseñar tu punto de partida.'),
  ('service_2_title', 'Plan mensual'),
  ('service_2_text', 'Menú personalizado, fácil de seguir y adaptado a tus gustos.'),
  ('service_3_title', 'Seguimiento online'),
  ('service_3_text', 'Ajustes y apoyo constante por WhatsApp para que no te desanimes.'),
  ('benefits_title', '¿Por qué elegirnos?'),
  ('benefit_1_title', 'Sin dietas extremas'),
  ('benefit_1_text', 'Aprendes a comer rico y variado, sin prohibiciones.'),
  ('benefit_2_title', '100% personalizado'),
  ('benefit_2_text', 'Tu plan se adapta a tu horario, presupuesto y gustos.'),
  ('benefit_3_title', 'Acompañamiento real'),
  ('benefit_3_text', 'Resolvemos tus dudas durante todo el proceso.'),
  ('benefit_4_title', 'Resultados sostenibles'),
  ('benefit_4_text', 'Hábitos que se quedan contigo, no efectos de rebote.'),
  ('testimonial_1_text', 'Por fin encontré un plan que puedo seguir sin sufrir. Me siento con más energía.'),
  ('testimonial_1_name', 'María, 34 años'),
  ('testimonial_2_text', 'El seguimiento por WhatsApp hizo toda la diferencia. Muy recomendada.'),
  ('testimonial_2_name', 'Carlos, 41 años'),
  ('contact_title', 'Agenda tu primera consulta'),
  ('contact_text', 'Cuéntame tu objetivo y te respondo en menos de 24 horas.'),
  ('whatsapp', '573001234567'),
  ('email_display', 'hola@nutrividastudio.com'),
  ('instagram', 'https://instagram.com/'),
  ('facebook', 'https://facebook.com/'),
  ('tiktok', 'https://tiktok.com/'),
  ('web3forms_key', ''),
  ('footer_text', '© 2026 NutriVida Studio. Todos los derechos reservados.')
on conflict (key) do nothing;

-- 4. Bucket público para fotos y permisos de subida solo para el admin
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do nothing;

create policy "admin sube fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'fotos');

create policy "admin actualiza fotos" on storage.objects
  for update to authenticated using (bucket_id = 'fotos');
