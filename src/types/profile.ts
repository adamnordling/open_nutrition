export interface Profile {
    sex: 'male' | 'female';
    age: number;
    weightKg: number;
    heightCm: number;
    activity: 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';
    goal: 'lose' | 'maintain' | 'gain';
    status: 'none' | 'pregnant1' | 'pregnant2' | 'pregnant3' | 'nursingEarly' | 'nursingLate';
    periodsStopped: boolean;
    smoker: boolean;
}
