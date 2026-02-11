-- Create simulation_results table for persisting analyst profiles
CREATE TABLE public.simulation_results (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL,
  scenario_id text NOT NULL,
  scenario_title text NOT NULL,
  total_score integer NOT NULL DEFAULT 0,
  grade text NOT NULL DEFAULT 'F',
  detection_score integer NOT NULL DEFAULT 0,
  decision_score integer NOT NULL DEFAULT 0,
  timeliness_score integer NOT NULL DEFAULT 0,
  thoroughness_score integer NOT NULL DEFAULT 0,
  decisions_correct integer NOT NULL DEFAULT 0,
  decisions_total integer NOT NULL DEFAULT 0,
  anomalies_detected integer NOT NULL DEFAULT 0,
  time_elapsed integer NOT NULL DEFAULT 0,
  analyst_rating text,
  completed_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(user_id, scenario_id)
);

-- Enable RLS
ALTER TABLE public.simulation_results ENABLE ROW LEVEL SECURITY;

-- Users can view their own results
CREATE POLICY "Users can view own simulation results"
ON public.simulation_results
FOR SELECT
USING (auth.uid() = user_id);

-- Users can insert their own results
CREATE POLICY "Users can insert own simulation results"
ON public.simulation_results
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own results (for replays)
CREATE POLICY "Users can update own simulation results"
ON public.simulation_results
FOR UPDATE
USING (auth.uid() = user_id);

-- Admins can view all results (for mentor review)
CREATE POLICY "Admins can view all simulation results"
ON public.simulation_results
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_simulation_results_updated_at
BEFORE UPDATE ON public.simulation_results
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();