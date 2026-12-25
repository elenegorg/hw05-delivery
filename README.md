# hw05-delivery
Admins-MacBook-Pro:hw-05 admin$ node delivery.js
შეკვეთა (42, 6 კმ, წევრი: false): ფასიანი მიტანა, საფასური: 6

1. Member order (`orderTotal = 20`, `distanceKm = 10`, `isMember = true`)
   - Expected: Free delivery (`0`)
   - Actual: `შეკვეთა (20, 10 კმ, წევრი: true): უფასო მიტანა, საფასური: 0`

2. Large non-member order (`orderTotal = 55`, `distanceKm = 8`, `isMember = false`)
   - Expected: Free delivery (`0`)
   - Actual: `შეკვეთა (55, 8 კმ, წევრი: false): უფასო მიტანა, საფასური: 0`

3. Small non-member order (`orderTotal = 42`, `distanceKm = 6`, `isMember = false`)
   - Expected: Paid delivery (`3 + 6 * 0.5 = 6`)
   - Actual: `შეკვეთა (42, 6 კმ, წევრი: false): ფასიანი მიტანა, საფასური: 6`

- Error type: ლოგიკური შეცდომა
- What happened: `if (isMember && orderTotal >= 50)` პირობის გამოყენებისას წევრსაც, რომლის შეკვეთა 50-ზე ნაკლები იყო, მაინც ფასიანი მიტანა უჩნდებოდა.
- How I fixed it: შევცვალე `&&` ლოგიკური `||` ოპერატორით (`isMember || orderTotal >= 50`).
