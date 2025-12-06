import { createClient } from "@/lib/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ParentAnnouncementsPage() {
  const supabase = await createClient()

  const { data: announcements } = await supabase
    .from("announcements")
    .select("*")
    .eq("is_active", true)
    .in("target_audience", ["all", "parents"])
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Announcements</h2>
        <p className="text-gray-600">View school announcements</p>
      </div>

      {announcements && announcements.length > 0 ? (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement.id}>
              <CardHeader>
                <CardTitle>{announcement.title}</CardTitle>
                <span className="inline-flex w-fit rounded-full bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-800">
                  {announcement.target_audience}
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{announcement.content}</p>
                <p className="mt-2 text-xs text-gray-500">
                  Posted on {new Date(announcement.created_at).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-600">No announcements available at the moment.</p>
        </Card>
      )}
    </div>
  )
}
