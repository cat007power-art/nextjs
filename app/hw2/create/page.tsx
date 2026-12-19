"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CreateCarPage() {
    const router = useRouter();

    const [brand, setBrand] = useState("");
    const [price, setPrice] = useState("");
    const [year, setYear] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setError("");
        setLoading(true);

        const newCar = {
            brand: brand.trim(),
            price: Number(price),
            year: Number(year),
        };

        try {
            const response = await fetch("/api/cars", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(newCar),
            });

            if (!response.ok) {
                throw new Error("Помилка створення автомобіля");
            }

            router.push("/hw2");
            router.refresh();

        } catch {
            setError("Не вдалося створити автомобіль");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="container">

            <h1>Додати автомобіль</h1>

            <form onSubmit={handleSubmit} className="car-form">

                <label htmlFor="brand">
                    Марка автомобіля
                </label>

                <input
                    id="brand"
                    type="text"
                    placeholder="BMW"
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    minLength={1}
                    maxLength={20}
                    pattern="[A-Za-z]+"
                    title="Введіть назву марки латинськими літерами"
                    required
                />

                <label htmlFor="price">
                    Ціна автомобіля
                </label>

                <input
                    id="price"
                    type="number"
                    placeholder="25000"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    min="0"
                    max="1000000"
                    step="1"
                    required
                />

                <label htmlFor="year">
                    Рік випуску
                </label>

                <input
                    id="year"
                    type="number"
                    placeholder="2020"
                    value={year}
                    onChange={(event) => setYear(event.target.value)}
                    min="1990"
                    max="2026"
                    step="1"
                    required
                />

                {error && (
                    <p className="error">{error}</p>
                )}

                <button
                    type="submit"
                    className="button"
                    disabled={loading}
                >
                    {loading
                        ? "Збереження..."
                        : "Створити автомобіль"}
                </button>

            </form>

            <Link href="/hw2" className="back-link">
                ← Повернутися до списку
            </Link>

        </main>
    );
}