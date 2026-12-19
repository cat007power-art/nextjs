const API_URL = "http://bigbird.space/carsAPI/v1/cars";

export interface Car {
    id: number;
    brand: string;
    price: number;
    year: number;
}

export interface NewCar {
    brand: string;
    price: number;
    year: number;
}

export async function getCars(): Promise<Car[]> {
    const response = await fetch(API_URL, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Не вдалося отримати автомобілі");
    }

    return response.json();
}

export async function createCar(car: NewCar) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(car),
    });

    if (!response.ok) {
        throw new Error("Не вдалося створити автомобіль");
    }

    return response.json();
}