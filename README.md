# Amer Karim — Specific Charge

The charge to mass ratio of a particle decides how it moves in a field. This page works out that ratio, the speed an accelerating voltage gives a particle, the radius it curves on in a magnetic field, and the ratio read back out of crossed fields.

**Live page:** https://amerkarim996.github.io/Amer-Karim-Specific-Charge/

## What it does

- **Voltage to path.** Pick the particle, the accelerating voltage and the flux density, and the page gives the specific charge, the speed, the radius of the circular path and the time of one revolution.
- **Crossed fields.** The electric field, the flux density and the measured radius give the speed from E/B and the specific charge from v/(rB), which is the measurement as it is done in the lab.
- **A comparison of the electron, the proton and the alpha particle**, with their masses, charges and ratios side by side.

Every number comes from `lib.js`, the same file the test suite runs.

## The physics

    e/m for the electron = 1.759 × 10¹¹ C kg⁻¹
    v = √(2eV/m)        r = mv / (eB)        T = 2πm / (eB)

An electron accelerated through 1 000 V reaches 1.88 × 10⁷ m s⁻¹, about six percent of the speed of light, and in a millitesla it curves on a 10.66 cm radius, going round in 35.7 ns. The proton, 1 836 times heavier with the same charge, has a ratio 1 836 times smaller and, at the same speed, a path 1 836 times wider. The alpha particle carries two charges on four nucleons, so its ratio is about half the proton's.

## Worked cases

- Electron, 1 000 V, 1 mT: 1.759 × 10¹¹ C/kg, 1.876 × 10⁷ m/s, 0.1066 m, 3.57 × 10⁻⁸ s.
- Crossed fields, E = 2 × 10⁵ V/m and B = 0.01 T: v = 2 × 10⁷ m/s, and a 1.139 mm radius gives back the electron's ratio.
- Proton ratio: 9.579 × 10⁷ C/kg.

## What it does not do

No relativistic correction, so the speed is the classical √(2eV/m); at a thousand volts the difference for an electron is under a tenth of a percent, and it grows quickly above a few tens of kilovolts. No ions other than the three listed.

## Why the numbers can be trusted

The suite in `test/specific.test.mjs` covers 10 cases: the electron ratio, the proton ratio and the 1 836 factor, the alpha ratio at half the proton's, the speed at 1 000 V, the radius and the period in a millitesla, the crossed-field round trip back to the electron ratio, every refusal (a zero mass, a zero charge, a zero voltage, a zero flux density, a zero radius, an unknown particle, a word), the comparison table order, the library in a bare context, and that the page loads the same library with no second copy of the constants.

```bash
npm test
```

## Files

- `lib.js` — the physics, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/specific.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

MIT licensed.
