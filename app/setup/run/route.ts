import { createClient } from "@supabase/supabase-js"
import { NextResponse } from "next/server"
import { readFileSync } from "fs"
import { join } from "path"

export async function POST() {
  try {
    const supabaseUrl = process.env.SUPABASE_SUPABASE_URL!
    const supabaseKey = process.env.SUPABASE_SUPABASE_SERVICE_ROLE_KEY!

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({ error: "Supabase credentials not found" }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })

    // Read and execute SQL scripts
    const scriptsDir = join(process.cwd(), "scripts")
    const scripts = ["001_create_tables.sql", "002_enable_rls.sql", "003_create_functions.sql", "004_seed_data.sql"]

    const results = []

    for (const scriptFile of scripts) {
      try {
        const scriptPath = join(scriptsDir, scriptFile)
        const sql = readFileSync(scriptPath, "utf-8")

        // Execute the SQL
        const { error } = await supabase.rpc("exec_sql", { sql_query: sql })

        if (error) {
          console.error(`Error executing ${scriptFile}:`, error)
          results.push({ script: scriptFile, status: "error", error: error.message })
        } else {
          results.push({ script: scriptFile, status: "success" })
        }
      } catch (err) {
        console.error(`Error reading ${scriptFile}:`, err)
        results.push({
          script: scriptFile,
          status: "error",
          error: err instanceof Error ? err.message : "Unknown error",
        })
      }
    }

    return NextResponse.redirect(new URL("/setup/success", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"))
  } catch (error) {
    console.error("Setup error:", error)
    return NextResponse.json(
      { error: "Failed to setup database", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
