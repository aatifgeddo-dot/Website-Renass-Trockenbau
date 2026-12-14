
# Renass Trockenbau
projects = [
    {"month": "Jan", "area_m2": 320, "cost_eur": 14500},
    {"month": "Feb", "area_m2": 480, "cost_eur": 21600},
    {"month": "Mar", "area_m2": 410, "cost_eur": 18450},
    {"month": "Apr", "area_m2": 650, "cost_eur": 29250}
]

total_area = sum(p["area_m2"] for p in projects)
total_revenue = sum(p["cost_eur"] for p in projects)

print(f"Total Compeled Area: {total_area}  m2")
print(f"Total Projekt Reven: {total_revenue} EUR")

