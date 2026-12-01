-- Run inside a rolled-back transaction. Exercise the anonymous grants/RLS,
-- not merely a privileged booking RPC. Each query must plan successfully.
SET LOCAL ROLE anon;
SELECT id,naam,actief FROM public.locaties WHERE actief=true LIMIT 1;
SELECT d.id,d.naam,p.id AS abonnement_id,p.prijs_per_maand
FROM public.diensten d LEFT JOIN public.abonnement_plannen p ON p.dienst_id=d.id
WHERE d.actief=true LIMIT 1;
SELECT id,salon_id,naam,rol,kleur,actief,locatie_id FROM public.medewerkers WHERE actief=true LIMIT 1;
SELECT id,salon_id,naam,actief,locatie_id FROM public.ruimtes WHERE actief=true LIMIT 1;
SELECT * FROM public.dienst_varianten WHERE actief=true LIMIT 1;
RESET ROLE;
