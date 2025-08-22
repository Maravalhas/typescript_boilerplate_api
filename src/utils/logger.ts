import prisma from "./prisma";

async function error(route: string, error: any) {
  await prisma.logs.create({
    data: {
      endpoint: route,
      error: error instanceof Error ? error.message : JSON.stringify(error),
    },
  });
}

export default { error };
