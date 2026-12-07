"use server";

import { parseReport } from "./validation";
import { createReport, setReportStatus } from "./records";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type ReportFormState = { error: string; success: string };

export async function sendReport(_: ReportFormState, data: FormData): Promise<ReportFormState> {
  try {
    createReport(parseReport(data));
    revalidatePath("/monitoreo/reportes");
    return { error: "", success: "Tu consulta o reporte se registró para revisión." };
  } catch (error) {
    return { error: error instanceof Error && !error.message.includes("SQLITE") ? error.message : "No se pudo guardar el reporte. Inténtalo de nuevo.", success: "" };
  }
}

export async function reviewReport(data: FormData): Promise<void> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/acceso-monitoreo");
  const id = Number(data.get("id"));
  const status = data.get("status");
  if (!Number.isSafeInteger(id) || id < 1 || (status !== "pendiente" && status !== "revisado")) throw new Error("Datos inválidos.");
  setReportStatus(id, status);
  revalidatePath("/monitoreo/reportes");
}
