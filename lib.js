/* Amer Karim - Specific Charge
 * The charge to mass ratio of a particle, the speed an accelerating voltage
 * gives it, the radius it curves at in a magnetic field, and the ratio read
 * back from crossed fields. No DOM; runs in the page and in Node.
 */
(function (root, factory) {
  if (typeof module === 'object' && module && module.exports) {
    module.exports = factory();
  } else {
    root.SpecificCharge = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var E_CHARGE = 1.602176634e-19;
  var M_ELECTRON = 9.1093837015e-31;
  var M_PROTON = 1.67262192369e-27;

  var PARTICLES = [
    { key: 'electron', label: 'إلكترون', mass: M_ELECTRON, charge: E_CHARGE },
    { key: 'proton', label: 'بروتون', mass: M_PROTON, charge: E_CHARGE },
    { key: 'alpha', label: 'جسيم ألفا', mass: 6.6446573357e-27, charge: 2 * E_CHARGE }
  ];

  function num(value, name) {
    var n = typeof value === 'string' ? Number(value) : value;
    if (typeof n !== 'number' || !isFinite(n)) {
      throw new TypeError(name + ' must be a number');
    }
    return n;
  }

  function positive(value, name) {
    var n = num(value, name);
    if (n <= 0) {
      throw new Error(name.charAt(0).toUpperCase() + name.slice(1) + ' must be above zero');
    }
    return n;
  }

  function particle(key) {
    var found = PARTICLES.filter(function (p) { return p.key === key; })[0];
    if (!found) {
      throw new Error('Unknown particle "' + key + '"');
    }
    return found;
  }

  function ratio(massKg, chargeC) {
    var m = positive(massKg, 'the mass');
    var q = positive(chargeC, 'the charge');
    return q / m;
  }

  function speed(voltageV, massKg, chargeC) {
    var v = positive(voltageV, 'the accelerating voltage');
    var m = positive(massKg, 'the mass');
    var q = positive(chargeC, 'the charge');
    return Math.sqrt(2 * q * v / m);
  }

  function radius(voltageV, fluxT, massKg, chargeC) {
    var b = positive(fluxT, 'the flux density');
    var v = speed(voltageV, massKg, chargeC);
    var m = positive(massKg, 'the mass');
    var q = positive(chargeC, 'the charge');
    return {
      speed: v,
      radiusM: m * v / (q * b),
      periodS: 2 * Math.PI * m / (q * b)
    };
  }

  function fromCrossedFields(electricField, fluxT, radiusM) {
    var e = positive(electricField, 'the electric field');
    var b = positive(fluxT, 'the flux density');
    var r = positive(radiusM, 'the radius');
    var v = e / b;
    return {
      speed: v,
      ratio: v / (r * b)
    };
  }

  function compare() {
    return PARTICLES.map(function (p) {
      return {
        key: p.key,
        label: p.label,
        mass: p.mass,
        charge: p.charge,
        ratio: p.charge / p.mass
      };
    });
  }

  return {
    constants: { electronMass: M_ELECTRON, protonMass: M_PROTON, elementaryCharge: E_CHARGE },
    particleList: PARTICLES,
    particle: particle,
    ratio: ratio,
    speed: speed,
    radius: radius,
    fromCrossedFields: fromCrossedFields,
    compare: compare
  };
});
