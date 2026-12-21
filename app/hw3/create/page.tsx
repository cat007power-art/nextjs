"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { carValidator } from "../validators/carValidator";

type CarForm = {
    brand: string;
    price: number;
    year: number;
};

export default function CreateCarPage() {
    const router = useRouter();

    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<CarForm>({
        resolver: joiResolver(carValidator),
        mode: "onChange"
    });

    const createCar = async (data: CarForm) => {
        setError("");

        const newCar = {
            brand: data.brand.trim(),
            price: data.price,
            year: data.year
        };

        try {
            const response = await fetch("/api/cars", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCar)
            });

            if (!response.ok) {
                throw new Error("Помилка створення автомобіля");
            }

            router.push("/hw3");
            router.refresh();

        } catch {
            setError("Не вдалося створити автомобіль");
        }
    };

    return (
        <main className="container">

            <h1>Додати автомобіль</h1>

            <form
                onSubmit={handleSubmit(createCar)}
                className="car-form"
                noValidate
            >

                <label htmlFor="brand">
                    Марка автомобіля
                </label>

                <input
                    id="brand"
                    type="text"
                    placeholder="BMW"
                    {...register("brand")}
                />

                {errors.brand && (
                    <p className="error">
                        {errors.brand.message}
                    </p>
                )}

                <label htmlFor="price">
                    Ціна автомобіля
                </label>

                <input
                    id="price"
                    type="number"
                    placeholder="25000"
                    {...register("price", {
                        valueAsNumber: true
                    })}
                />

                {errors.price && (
                    <p className="error">
                        {errors.price.message}
                    </p>
                )}

                <label htmlFor="year">
                    Рік випуску
                </label>

                <input
                    id="year"
                    type="number"
                    placeholder="2020"
                    {...register("year", {
                        valueAsNumber: true
                    })}
                />

                {errors.year && (
                    <p className="error">
                        {errors.year.message}
                    </p>
                )}

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="button"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Збереження..."
                        : "Створити автомобіль"}
                </button>

            </form>

            <Link href="/hw3" className="back-link">
                ← Повернутися до списку
            </Link>

        </main>
    );
}