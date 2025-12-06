"use server"

import { createClient } from "@supabase/supabase-js"

export async function setupDatabase() {
  try {
    const supabaseUrl = process.env.SUPABASE_SUPABASE_URL!
    const supabaseServiceKey = process.env.SUPABASE_SUPABASE_SERVICE_ROLE_KEY!

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    // Script 1: Create tables
    const { error: error1 } = await supabase.rpc("exec", {
      sql: `
        -- Enable UUID extension
        create extension if not exists "uuid-ossp";
        
        -- Create enum types
        DO $$ BEGIN
          CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student', 'parent');
        EXCEPTION
          WHEN duplicate_object THEN null;
        END $$;
        
        -- Create profiles table
        create table if not exists public.profiles (
          id uuid primary key,
          email text unique not null,
          full_name text not null,
          role user_role not null,
          created_at timestamp with time zone default now()
        );
      `,
    })

    if (error1) console.error("Error creating tables:", error1)

    // Create test users using Supabase Auth
    const testUsers = [
      { email: "admin@school.com", password: "admin123", role: "admin", name: "Admin User" },
      { email: "teacher@school.com", password: "teacher123", role: "teacher", name: "Teacher User" },
      { email: "student@school.com", password: "student123", role: "student", name: "Student User" },
      { email: "parent@school.com", password: "parent123", role: "parent", name: "Parent User" },
    ]

    for (const user of testUsers) {
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
      })

      if (!authError && authData.user) {
        await supabase.from("profiles").insert({
          id: authData.user.id,
          email: user.email,
          full_name: user.name,
          role: user.role,
        })
      }
    }

    return { success: true }
  } catch (error) {
    console.error("Setup error:", error)
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" }
  }
}
