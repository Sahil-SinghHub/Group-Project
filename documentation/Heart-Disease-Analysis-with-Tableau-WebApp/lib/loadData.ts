import fs from "fs";
import path from "path";

export interface HeartRecord {
    HeartDisease: string;
    BMI: number;
    Smoking: string;
    AlcoholDrinking: string;
    Stroke: string;
    PhysicalHealth: number;
    MentalHealth: number;
    DiffWalking: string;
    Sex: string;
    AgeCategory: string;
    Race: string;
    Diabetic: string;
    PhysicalActivity: string;
    GenHealth: string;
    SleepTime: number;
    Asthma: string;
    KidneyDisease: string;
    SkinCancer: string;
}

let cachedData: HeartRecord[] | null = null;

function parseCsvRow(raw: Record<string, string>): HeartRecord {
    const toNum = (v: string) => parseFloat(v) || 0;
    return {
        HeartDisease: raw.HeartDisease ?? "",
        BMI: toNum(raw.BMI),
        Smoking: raw.Smoking ?? "",
        AlcoholDrinking: raw.AlcoholDrinking ?? "",
        Stroke: raw.Stroke ?? "",
        PhysicalHealth: toNum(raw.PhysicalHealth),
        MentalHealth: toNum(raw.MentalHealth),
        DiffWalking: raw.DiffWalking ?? "",
        Sex: raw.Sex ?? "",
        AgeCategory: raw.AgeCategory ?? "",
        Race: raw.Race ?? "",
        Diabetic: raw.Diabetic ?? "",
        PhysicalActivity: raw.PhysicalActivity ?? "",
        GenHealth: raw.GenHealth ?? "",
        SleepTime: toNum(raw.SleepTime),
        Asthma: raw.Asthma ?? "",
        KidneyDisease: raw.KidneyDisease ?? "",
        SkinCancer: raw.SkinCancer ?? "",
    };
}

export function loadHeartData(): HeartRecord[] {
    if (cachedData) return cachedData;

    const csvPath = path.join(process.cwd(), "data", "heart_disease_cleaned.csv");
    const csvText = fs.readFileSync(csvPath, "utf8");

    const lines = csvText.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];

    const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
    const records: HeartRecord[] = [];

    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(",");
        if (values.length < headers.length) continue;
        const raw: Record<string, string> = {};
        headers.forEach((h, idx) => {
            raw[h] = (values[idx] ?? "").trim().replace(/^"|"$/g, "");
        });
        if (raw.HeartDisease) {
            records.push(parseCsvRow(raw));
        }
    }

    cachedData = records;
    return cachedData;
}
