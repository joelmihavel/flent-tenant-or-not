import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://iaojokrpwecmmlpsbxta.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlhb2pva3Jwd2VjbW1scHNieHRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg5NDY5NTQsImV4cCI6MjA5NDUyMjk1NH0.eJt1baR3R3PZZPqj_-HDmdARWZm_bi8Nv4QDYKz6V8U'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
