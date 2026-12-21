import Link from "next/link";
import { getCars, Car } from "./services/cars.service";

export default async function CarsPage() {
    let cars: Car[] = [];
    let error = "";

    try {
        cars = await getCars();
    } catch {
        error = "Не вдалося завантажити автомобілі";
    }

    return (
        <main className="container">

            <h1>Список автомобілів</h1>

            <Link href="/hw3/create" className="button">
                Додати автомобіль
            </Link>

            {error && <p className="error">{error}</p>}

            {!error && cars.length === 0 && (
                <p>Автомобілів немає</p>
            )}

            <div className="cars">
                {cars.map((car) => (
                    <div className="car-card" key={car.id}>

                        <h2>{car.brand}</h2>

                        <p>Ціна: {car.price}</p>

                        <p>Рік випуску: {car.year}</p>

                    </div>
                ))}
            </div>

        </main>
    );
}