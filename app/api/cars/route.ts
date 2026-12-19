import { NextResponse } from "next/server";
import {
    createCar,
    NewCar
} from "../../hw2/services/cars.service";

export async function POST(request: Request) {
    try {
        const car: NewCar = await request.json();

        if (
            typeof car.brand !== "string" ||
            !/^[A-Za-z]+$/.test(car.brand) ||
            car.brand.length > 20 ||
            typeof car.price !== "number" ||
            !Number.isInteger(car.price) ||
            car.price < 0 ||
            car.price > 1000000 ||
            typeof car.year !== "number" ||
            !Number.isInteger(car.year) ||
            car.year < 1990 ||
            car.year > 2026
        ) {
            return NextResponse.json(
                { message: "Некоректні дані автомобіля" },
                { status: 400 }
            );
        }

        await createCar(car);

        return NextResponse.json(
            { message: "Автомобіль успішно створено" },
            { status: 201 }
        );

    } catch {
        return NextResponse.json(
            { message: "Помилка створення автомобіля" },
            { status: 500 }
        );
    }
}