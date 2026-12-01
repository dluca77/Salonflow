-- Owner policies must not run for anonymous bookings: their owner_id lookup
-- conflicts with the intentionally restricted public salon column grants.
BEGIN;
ALTER POLICY locaties_select_own_salon ON public.locaties TO authenticated;
ALTER POLICY locaties_insert_own_salon ON public.locaties TO authenticated;
ALTER POLICY locaties_update_own_salon ON public.locaties TO authenticated;
ALTER POLICY "Eigen diensten" ON public.diensten TO authenticated;
ALTER POLICY abonnement_plannen_select_own_salon ON public.abonnement_plannen TO authenticated;
ALTER POLICY abonnement_plannen_insert_own_salon ON public.abonnement_plannen TO authenticated;
ALTER POLICY abonnement_plannen_update_own_salon ON public.abonnement_plannen TO authenticated;
ALTER POLICY dienst_varianten_select_eigen_salon ON public.dienst_varianten TO authenticated;
ALTER POLICY dienst_varianten_write_eigenaar ON public.dienst_varianten TO authenticated;
ALTER POLICY ruimtes_select_eigen_salon ON public.ruimtes TO authenticated;
ALTER POLICY ruimtes_write_eigenaar ON public.ruimtes TO authenticated;
COMMIT;
