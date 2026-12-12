# Amer Karim | Modular Powers

Arabic arithmetic worksheet for calculating a nonnegative remainder of a power by repeated squaring. The table shows which powers contribute according to the parity of the remaining exponent. For example, 3 to the 13th gives remainder 3 modulo 7. Negative bases are normalized. This worksheet uses the convention that every base raised to exponent zero is the empty product 1, which is then reduced modulo the divisor. Inputs are capped at 12 digits and integer arithmetic uses BigInt.

Open `index.html` or run `npm test`. No dependencies. MIT.
