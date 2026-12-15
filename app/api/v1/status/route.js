export function GET() {
  return Response.json({ updated_at: new Date().toISOString() });
}
