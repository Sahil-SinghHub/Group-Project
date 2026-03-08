import { HeartRecord } from "./loadData";

export type FilterState = {
    sex: string[];
    ageCategories: string[];
    smoking: string | null;
    alcohol: string | null;
    diabetic: string[];
    physicalActivity: string | null;
    bmiCategory: string[];
};

export const AGE_CATEGORIES = [
    "18-24", "25-29", "30-34", "35-39", "40-44", "45-49",
    "50-54", "55-59", "60-64", "65-69", "70-74", "75-79", "80 or older",
];

export const GEN_HEALTH_ORDER = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export function getBMICategory(bmi: number): string {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
}

export function applyFilters(data: HeartRecord[], filters: FilterState): HeartRecord[] {
    return data.filter((r) => {
        if (filters.sex.length > 0 && !filters.sex.includes(r.Sex)) return false;
        if (filters.ageCategories.length > 0 && !filters.ageCategories.includes(r.AgeCategory)) return false;
        if (filters.smoking !== null && r.Smoking !== filters.smoking) return false;
        if (filters.alcohol !== null && r.AlcoholDrinking !== filters.alcohol) return false;
        if (filters.diabetic.length > 0 && !filters.diabetic.includes(r.Diabetic)) return false;
        if (filters.physicalActivity !== null && r.PhysicalActivity !== filters.physicalActivity) return false;
        if (filters.bmiCategory.length > 0 && !filters.bmiCategory.includes(getBMICategory(r.BMI))) return false;
        return true;
    });
}

export function getKPIStats(data: HeartRecord[]) {
    const total = data.length;
    const hdCount = data.filter((r) => r.HeartDisease === "Yes").length;
    const avgBMI = total > 0 ? data.reduce((s, r) => s + (r.BMI || 0), 0) / total : 0;
    const activeCount = data.filter((r) => r.PhysicalActivity === "Yes").length;
    return {
        total,
        hdPercent: total > 0 ? ((hdCount / total) * 100).toFixed(1) : "0.0",
        avgBMI: avgBMI.toFixed(1),
        activePercent: total > 0 ? ((activeCount / total) * 100).toFixed(1) : "0.0",
    };
}

export function getGenderHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; no: number }> = {};
    data.forEach((r) => {
        if (!groups[r.Sex]) groups[r.Sex] = { yes: 0, no: 0 };
        if (r.HeartDisease === "Yes") groups[r.Sex].yes++;
        else groups[r.Sex].no++;
    });
    return Object.entries(groups).map(([sex, counts]) => ({
        sex,
        "Heart Disease": counts.yes,
        "No Heart Disease": counts.no,
        total: counts.yes + counts.no,
        hdPercent: (((counts.yes) / (counts.yes + counts.no)) * 100).toFixed(1),
    }));
}

export function getAgeCategoryHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    AGE_CATEGORIES.forEach((a) => { groups[a] = { yes: 0, total: 0 }; });
    data.forEach((r) => {
        const age = r.AgeCategory;
        if (groups[age]) {
            groups[age].total++;
            if (r.HeartDisease === "Yes") groups[age].yes++;
        }
    });
    return AGE_CATEGORIES.map((age) => ({
        age,
        "HD %": groups[age].total > 0
            ? parseFloat(((groups[age].yes / groups[age].total) * 100).toFixed(1))
            : 0,
        total: groups[age].total,
    }));
}

export function getRaceHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; no: number }> = {};
    data.forEach((r) => {
        const race = r.Race || "Unknown";
        if (!groups[race]) groups[race] = { yes: 0, no: 0 };
        if (r.HeartDisease === "Yes") groups[race].yes++;
        else groups[race].no++;
    });
    return Object.entries(groups)
        .map(([race, counts]) => ({
            race: race.length > 24 ? race.substring(0, 22) + "…" : race,
            "Heart Disease": counts.yes,
            "No Heart Disease": counts.no,
            hdPercent: (((counts.yes) / (counts.yes + counts.no)) * 100).toFixed(1),
        }))
        .sort((a, b) => b["Heart Disease"] - a["Heart Disease"]);
}

export function getSmokingAlcoholHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {
        "Smoker & Drinker": { yes: 0, total: 0 },
        "Smoker Only": { yes: 0, total: 0 },
        "Drinker Only": { yes: 0, total: 0 },
        "Neither": { yes: 0, total: 0 },
    };
    data.forEach((r) => {
        const smokes = r.Smoking === "Yes";
        const drinks = r.AlcoholDrinking === "Yes";
        const key = smokes && drinks ? "Smoker & Drinker"
            : smokes ? "Smoker Only"
                : drinks ? "Drinker Only"
                    : "Neither";
        groups[key].total++;
        if (r.HeartDisease === "Yes") groups[key].yes++;
    });
    return Object.entries(groups).map(([group, counts]) => ({
        group,
        "Heart Disease": counts.yes,
        "HD %": counts.total > 0
            ? parseFloat(((counts.yes / counts.total) * 100).toFixed(1))
            : 0,
        total: counts.total,
    }));
}

export function getPhysicalActivityHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; no: number }> = {
        "Active": { yes: 0, no: 0 },
        "Not Active": { yes: 0, no: 0 },
    };
    data.forEach((r) => {
        const key = r.PhysicalActivity === "Yes" ? "Active" : "Not Active";
        if (r.HeartDisease === "Yes") groups[key].yes++;
        else groups[key].no++;
    });
    return Object.entries(groups).map(([activity, counts]) => ({
        activity,
        "Heart Disease": counts.yes,
        "No Heart Disease": counts.no,
        hdPercent: ((counts.yes / (counts.yes + counts.no)) * 100).toFixed(1),
    }));
}

export function getDiabeticStrokeHDData(data: HeartRecord[]) {
    const diabeticMap: Record<string, string> = {
        "Yes": "Diabetic",
        "No": "Not Diabetic",
        "No, borderline diabetes": "Borderline",
        "Yes (during pregnancy)": "Gestational",
    };
    const groups: Record<string, { hd: number; stroke: number; both: number; total: number }> = {};
    data.forEach((r) => {
        const key = diabeticMap[r.Diabetic] || r.Diabetic;
        if (!groups[key]) groups[key] = { hd: 0, stroke: 0, both: 0, total: 0 };
        groups[key].total++;
        if (r.HeartDisease === "Yes") groups[key].hd++;
        if (r.Stroke === "Yes") groups[key].stroke++;
        if (r.HeartDisease === "Yes" && r.Stroke === "Yes") groups[key].both++;
    });
    return Object.entries(groups).map(([diabetic, counts]) => ({
        diabetic,
        "Heart Disease %": counts.total > 0 ? parseFloat(((counts.hd / counts.total) * 100).toFixed(1)) : 0,
        "Stroke %": counts.total > 0 ? parseFloat(((counts.stroke / counts.total) * 100).toFixed(1)) : 0,
        total: counts.total,
    }));
}

export function getGenHealthHDData(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    GEN_HEALTH_ORDER.forEach((g) => { groups[g] = { yes: 0, total: 0 }; });
    data.forEach((r) => {
        const gh = r.GenHealth?.trim().replace(/^"|"$/g, "") || "";
        if (groups[gh] !== undefined) {
            groups[gh].total++;
            if (r.HeartDisease === "Yes") groups[gh].yes++;
        }
    });
    return GEN_HEALTH_ORDER.map((health) => ({
        health,
        "HD %": groups[health].total > 0
            ? parseFloat(((groups[health].yes / groups[health].total) * 100).toFixed(1))
            : 0,
        total: groups[health].total,
    }));
}

export function getHDPieData(data: HeartRecord[]) {
    const yes = data.filter((r) => r.HeartDisease === "Yes").length;
    const no = data.length - yes;
    return [
        { id: "Heart Disease", label: "Heart Disease", value: yes, color: "#E63946" },
        { id: "No Heart Disease", label: "No Heart Disease", value: no, color: "#2EC4B6" },
    ];
}

export function getBMIScatterData(data: HeartRecord[]) {
    // Sample up to 600 records for performance
    const sampled = data.filter((_, i) => i % Math.ceil(data.length / 600) === 0);
    return sampled.map((r) => ({
        x: r.BMI,
        y: parseFloat(r.AgeCategory?.split("-")[0] || "50"),
        hd: r.HeartDisease === "Yes",
        sex: r.Sex,
    }));
}

// Pre-aggregate all chart data for hero/story sections (server-side)
export function getAllAggregatedData(data: HeartRecord[]) {
    return {
        gender: getGenderHDData(data),
        age: getAgeCategoryHDData(data),
        race: getRaceHDData(data),
        smokingAlcohol: getSmokingAlcoholHDData(data),
        physicalActivity: getPhysicalActivityHDData(data),
        diabeticStroke: getDiabeticStrokeHDData(data),
        genHealth: getGenHealthHDData(data),
        kpi: getKPIStats(data),
        hdPie: getHDPieData(data),
        totalRecords: data.length,
    };
}
