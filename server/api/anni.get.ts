export default defineEventHandler(() => all<{ anno: number }>('SELECT DISTINCT anno FROM sfilate ORDER BY anno DESC').map((r) => r.anno))
