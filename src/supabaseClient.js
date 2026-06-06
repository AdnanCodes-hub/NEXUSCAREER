
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ovdkcvvwunggafzdwenj.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92ZGtjdnZ3dW5nZ2FmemR3ZW5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2MzMyNjcsImV4cCI6MjA5MzIwOTI2N30.UWqrobuQ9MkbzAJ_d8kHAqV0RW5bISaHvYIbjAjF_gw"

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase