from .models import CarMake, CarModel


def initiate():
    car_make_data = [
        {"name": "NISSAN", "description": "Great cars. Japanese technology"},
        {"name": "Mercedes", "description": "Great cars. German technology"},
        {"name": "Audi", "description": "Great cars. German technology"},
        {"name": "Kia", "description": "Great cars. Korean technology"},
        {"name": "Toyota", "description": "Great cars. Japanese technology"},
    ]

    for make_data in car_make_data:
        make, created = CarMake.objects.get_or_create(
            name=make_data["name"],
            defaults={"description": make_data["description"]}
        )

    car_model_data = [
        ("Pathfinder", "SUV", 2023, 1, "NISSAN"),
        ("Qashqai", "SUV", 2023, 2, "NISSAN"),
        ("XTRAIL", "SUV", 2023, 3, "NISSAN"),
        ("A-Class", "SUV", 2023, 4, "Mercedes"),
        ("C-Class", "SUV", 2023, 5, "Mercedes"),
        ("E-Class", "SUV", 2023, 6, "Mercedes"),
        ("A4", "SUV", 2023, 7, "Audi"),
        ("A5", "SUV", 2023, 8, "Audi"),
        ("A6", "SUV", 2023, 9, "Audi"),
        ("Sorrento", "SUV", 2023, 10, "Kia"),
        ("Carnival", "SUV", 2023, 11, "Kia"),
        ("Cerato", "Sedan", 2023, 12, "Kia"),
        ("Corolla", "Sedan", 2023, 13, "Toyota"),
        ("Camry", "Sedan", 2023, 14, "Toyota"),
        ("Kluger", "SUV", 2023, 15, "Toyota"),
    ]

    for name, car_type, year, dealer_id, make_name in car_model_data:
        make = CarMake.objects.get(name=make_name)
        CarModel.objects.get_or_create(
            car_make=make,
            name=name,
            defaults={
                "type": car_type,
                "year": year,
                "dealer_id": dealer_id
            }
        )
