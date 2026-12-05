DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.pilot_enquiries;
CREATE POLICY "Anyone can submit a valid enquiry" ON public.pilot_enquiries
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(organisation) <= 150
  AND role IN ('enterprise','individual','respondent')
  AND char_length(btrim(message)) BETWEEN 10 AND 1000
);
GRANT INSERT ON public.pilot_enquiries TO authenticated;