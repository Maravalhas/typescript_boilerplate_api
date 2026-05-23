import prisma from "./prisma";

async function error(route: string, error: any) {
  console.error(`Error on ${route}:`, error);
  await prisma.logs.create({
    data: {
      endpoint: route,
      error: error instanceof Error ? error.message : JSON.stringify(error),
    },
  });
}

export default { error };
