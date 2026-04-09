import { Router, type IRouter } from "express";
import { db, reservationsTable } from "@workspace/db";
import { CreateReservationBody, ListReservationsResponse, ListReservationsResponseItem } from "@workspace/api-zod";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/reservations", async (req, res): Promise<void> => {
  const parsed = CreateReservationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid reservation body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [reservation] = await db
    .insert(reservationsTable)
    .values(parsed.data)
    .returning();

  req.log.info({ id: reservation.id, name: reservation.name }, "Reservation created");
  res.status(201).json(ListReservationsResponseItem.parse({
    ...reservation,
    createdAt: reservation.createdAt.toISOString(),
  }));
});

router.get("/reservations", async (_req, res): Promise<void> => {
  const reservations = await db
    .select()
    .from(reservationsTable)
    .orderBy(desc(reservationsTable.createdAt));

  res.json(ListReservationsResponse.parse(
    reservations.map(r => ({ ...r, createdAt: r.createdAt.toISOString() }))
  ));
});

export default router;
