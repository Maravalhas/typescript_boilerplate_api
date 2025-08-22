import * as z from "zod";

export function validatePagination<T extends readonly string[]>(
  pagination: Record<string, unknown>,
  validOrderKeys: T
) {
  const paginationSchema = z.object({
    offset: z.coerce.number().gte(0),
    limit: z.coerce.number().gte(1),
    order: z.tuple([
      z.enum<T>(validOrderKeys),
      z.preprocess(
        (val) => (typeof val === "string" ? val.toLowerCase() : val),
        z.enum(["asc", "desc"])
      ),
    ]),
  });
  return paginationSchema.safeParse(pagination);
}
