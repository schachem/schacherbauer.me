const rotations = [2, -3, 3, -2, 4, -2];

export const getRot = (i: number): number => rotations[i % rotations.length];