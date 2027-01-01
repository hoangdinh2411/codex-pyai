import { ModuleData, ExerciseData } from "./types";
import { MODULES_01_TO_06 } from "./modules01to06";
import { MODULES_07_TO_12 } from "./modules07to12";
import { EXERCISES_01_TO_06 } from "./exercises01to06";
import { EXERCISES_07_TO_11 } from "./exercises07to11";

export const ALL_MODULES: Record<string, ModuleData> = {
  ...MODULES_01_TO_06,
  ...MODULES_07_TO_12,
};

export const ALL_EXERCISES: Record<string, ExerciseData> = {
  ...EXERCISES_01_TO_06,
  ...EXERCISES_07_TO_11,
};
