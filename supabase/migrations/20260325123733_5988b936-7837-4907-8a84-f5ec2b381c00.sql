-- Create table for event registrations
CREATE TABLE public.event_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public registration form)
CREATE POLICY "Anyone can register" ON public.event_registrations
  FOR INSERT WITH CHECK (true);

-- No public read access - only viewable via Cloud dashboard
CREATE POLICY "No public read" ON public.event_registrations
  FOR SELECT USING (false);