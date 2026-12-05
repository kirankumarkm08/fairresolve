CREATE TABLE public.pilot_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  organisation text NOT NULL DEFAULT '' CHECK (char_length(organisation) <= 150),
  role text NOT NULL CHECK (role IN ('enterprise','individual','respondent')),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 1000)
);
GRANT INSERT ON public.pilot_enquiries TO anon;
GRANT ALL ON public.pilot_enquiries TO service_role;
ALTER TABLE public.pilot_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an enquiry" ON public.pilot_enquiries FOR INSERT TO anon WITH CHECK (true);