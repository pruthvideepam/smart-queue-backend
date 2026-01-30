import sql from "../../config/neon";

export async function addQueueEntry(
  userId: string,
  serviceId: string,
  priorityScore: number
) {
  await sql`
    INSERT INTO queue_entries (user_id, service_id, priority_score)
    VALUES (${userId}, ${serviceId}, ${priorityScore})
  `;
}

export async function getNextQueueEntry(serviceId: string) {
  const result = await sql`
    DELETE FROM queue_entries
    WHERE id = (
      SELECT id
      FROM queue_entries
      WHERE service_id = ${serviceId}
      ORDER BY priority_score DESC, created_at ASC
      LIMIT 1
      FOR UPDATE
    )
    RETURNING *;
  `;

  return result[0] || null;
}


export async function removeQueueEntry(id: number) {
  await sql`
    DELETE FROM queue_entries WHERE id = ${id}
  `;
}

export async function listQueueEntries(serviceId: string) {
  const result = await sql`
    SELECT id, user_id, service_id, priority_score, created_at
    FROM queue_entries
    WHERE service_id = ${serviceId}
    ORDER BY priority_score DESC, created_at ASC
  `;
  return result;
}

export async function addToHistory(
  userId: string,
  serviceId: string,
  priorityScore: number
) {
  await sql`
    INSERT INTO queue_history (user_id, service_id, priority_score)
    VALUES (${userId}, ${serviceId}, ${priorityScore})
  `;
}

export async function getQueueHistory(serviceId: string) {
  const result = await sql`
    SELECT *
    FROM queue_history
    WHERE service_id = ${serviceId}
    ORDER BY served_at DESC
  `;
  return result;
}
