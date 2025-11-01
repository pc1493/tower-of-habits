import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://iouvrbxvyqdagnpkbqbu.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvdXZyYnh2eXFkYWducGticWJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5NDQyMzksImV4cCI6MjA3NzUyMDIzOX0.pmP1sgpI2P62byrb1QA-l2yZL4kUnUnQ6WbchDDXucs'

export const supabase = createClient(supabaseUrl, supabaseKey)
